import type { PackItem } from "@evolum/content/domain";
import type { CompetencyProgress, LessonVariant } from "@evolum/learning/domain";
import { DEFAULT_PATH, dayKey } from "../path/days";
import { getAllValues, getValue, openDatabase, putValue, request } from "./idb";
import {
  migrateDayDoneV1,
  migrateProgressV1,
  migrateResumeV1,
  missionHistoryOf,
  type DayDoneRecord,
  type MissionDone,
  type MissionRecord,
  type MissionStatus,
} from "./profile-migration";

export type { DayDoneRecord, MissionDone, MissionRecord, MissionStatus } from "./profile-migration";

/**
 * `evolum-profile-{profile_id}` (§7.2): one database per device profile, so switching profiles shows nothing of the
 * other (RF-06 CA1). Stores: days_done, prefs, sync_queue, progress_cache, lesson_resume, personal, faith_seen.
 * Nothing is sent in E6: the sync queue only fills (RF-02 CA2). Version 2 (J3, RN-112): Days are keyed
 * "{path_code}:{day_number}" in days_done, lesson_resume and progress_cache.lessons.
 */

/** The first answer of a slot (RN-28), in the shape of `answer` (§7.1). Only knowledge items get here. */
export interface FirstAnswer {
  readonly slot: number;
  readonly purpose: "core" | "review";
  readonly competency: string | null;
  /** "template_code@version" or the authored item id. */
  readonly item_ref: string;
  readonly seed: number | null;
  readonly response_raw: string | null;
  readonly response_normalized: string | null;
  readonly dont_know: boolean;
  readonly is_correct: boolean;
  readonly error_code: string | null;
  /** Instance key for mastery (RN-20): template@version#seed, or the authored id. Device only. */
  readonly instance: string;
  readonly answered_at: string;
}

/** A knowledge item of a competency, kept with what the review needs to replay it offline (RF-13, RN-29a). */
export interface ReviewSource {
  readonly origin_hash: string;
  readonly item: PackItem;
  readonly regime: "techne" | "ethos" | null;
  readonly confessional: boolean;
}

/** The review slot (99) chosen when the lesson attempt starts (RF-13). */
export interface ReviewPlan {
  readonly competency: string;
  readonly source: ReviewSource;
}

/** Where the person stopped in a Day (RF-10 CA4). */
export interface LessonResume {
  /** "{path_code}:{day_number}" (RN-112), the key of the store. */
  readonly key: string;
  readonly path: string;
  readonly day_number: number;
  readonly content_hash: string;
  readonly attempt_id: string;
  readonly started_at: string;
  readonly variant: LessonVariant;
  /** Index of the current step of the player. */
  readonly step: number;
  readonly answers: Readonly<Record<number, FirstAnswer>>;
  readonly review: ReviewPlan | null;
}

/** Local copy of progress (§7.2 `progress_cache`). For the Visitor it is the only copy. */
export interface ProgressCache {
  /**
   * Frozen XP (I48, RN-135 item 6): the XP an E6 build already kept on this device stays here, never read, never
   * written, never migrated. Typed locally on purpose: apps/web imports nothing of rewards.ts.
   */
  readonly xp?: unknown;
  readonly competencies: Readonly<Record<string, CompetencyProgress>>;
  readonly review_sources: Readonly<Record<string, readonly ReviewSource[]>>;
  /** Lesson Days done, by "{path_code}:{day_number}" (RN-112). `done_at` (IJ-19) is absent on records from before J3. */
  readonly lessons: Readonly<Record<string, { readonly variant: LessonVariant; readonly done_on: string; readonly done_at?: string }>>;
  /** By mission code (global, RN-39). `ever_done` keeps the last Fiz or Tentei ever marked, whatever came after. */
  readonly missions: Readonly<Record<string, MissionRecord>>;
  /** Labels of the competencies seen in packs, for "Você praticou" and Praticar. */
  readonly labels: Readonly<Record<string, string>>;
}

export const EMPTY_PROGRESS: ProgressCache = { competencies: {}, review_sources: {}, lessons: {}, missions: {}, labels: {} };

export interface Prefs {
  /** RF-58: the Trilha the profile follows now. Device only; never in a URL, query or header (RN-111). */
  readonly active_path: string;
  /** RF-03 screen 1: "Ouvir e ler" or "Só ler". */
  readonly learn_mode: "listen_and_read" | "read_only";
  readonly font_size: "A" | "A+" | "A++";
  /** RF-28 (toggle in E13). */
  readonly calm_mode: boolean;
  /** RF-03 screen 2. Never changes the path order (CA4). */
  readonly focus: string | null;
  /** RF-03 screen 3. */
  readonly daily_minutes: string | null;
  readonly onboarding_start_seen: boolean;
  readonly onboarding_after_lesson_seen: boolean;
  /** RF-56: the Moldura off, for the frame test only (toggle in the `family` and `fase0` artifacts, J13). Device only. */
  readonly frame_off: boolean;
  /** Proposta 10: the Exodus prologue was seen or skipped once (it opens the game; it can be seen again from the guide). */
  readonly travessia_seen: boolean;
}

const DEFAULT_PREFS: Prefs = {
  active_path: DEFAULT_PATH,
  learn_mode: "listen_and_read",
  font_size: "A",
  calm_mode: false,
  focus: null,
  daily_minutes: null,
  onboarding_start_seen: false,
  onboarding_after_lesson_seen: false,
  frame_off: false,
  travessia_seen: false,
};

/** Pending events (RF-30). Sent by the sync of E8, never in E6. */
export type QueuedEvent =
  | {
      readonly client_event_id: string;
      readonly type: "attempt";
      readonly payload: {
        readonly attempt_id: string;
        readonly kind: "lesson" | "review";
        readonly path: string;
        readonly day_number: number | null;
        readonly content_hash: string | null;
        readonly variant: LessonVariant | null;
        readonly started_at: string;
        readonly finished_at: string;
        readonly answers: readonly Omit<FirstAnswer, "instance">[];
      };
    }
  | {
      readonly client_event_id: string;
      readonly type: "mission_status";
      /** RF-15 CA1: only these four fields. No text. */
      readonly payload: { readonly mission_code: string; readonly status: MissionStatus; readonly client_event_id: string; readonly occurred_at: string };
    };

export const PROFILE_STORES = {
  daysDone: "days_done",
  prefs: "prefs",
  syncQueue: "sync_queue",
  progress: "progress_cache",
  resume: "lesson_resume",
  personal: "personal",
  faithSeen: "faith_seen",
  /** RF-68 (Revisão 3.2.1): sayings kept with "Levar comigo". Device only, never sent, never projected (I60). */
  keptSayings: "kept_sayings",
} as const;

const PROFILE_DB_VERSION = 3;

/** Moves every record of `store` to a new store keyed by `key`, inside the versionchange transaction. */
function rekeyStore(db: IDBDatabase, tx: IDBTransaction, store: string, migrate: (record: never) => unknown): void {
  const read = tx.objectStore(store).getAll();
  read.onsuccess = () => {
    const records = read.result as never[];
    db.deleteObjectStore(store);
    const next = db.createObjectStore(store, { keyPath: "key" });
    for (const record of records) next.put(migrate(record));
  };
}

/** RN-112, MJ-2: v1 → v2 inside the versionchange transaction, so a failure aborts it and v1 stays whole. */
function migrateFromV1(db: IDBDatabase, tx: IDBTransaction): void {
  rekeyStore(db, tx, PROFILE_STORES.daysDone, migrateDayDoneV1);
  rekeyStore(db, tx, PROFILE_STORES.resume, migrateResumeV1);
  const queued = tx.objectStore(PROFILE_STORES.syncQueue).getAll();
  queued.onsuccess = () => {
    const progressStore = tx.objectStore(PROFILE_STORES.progress);
    const read = progressStore.get("progress");
    read.onsuccess = () => {
      if (read.result) progressStore.put(migrateProgressV1(read.result as ProgressCache, queued.result as QueuedEvent[]), "progress");
    };
  };
}

export function openProfileDb(profileId: string): Promise<IDBDatabase> {
  return openDatabase(`evolum-profile-${profileId}`, PROFILE_DB_VERSION, (db, oldVersion, tx) => {
    if (oldVersion >= 1) {
      if (oldVersion < 2) migrateFromV1(db, tx);
      if (oldVersion < 3) db.createObjectStore(PROFILE_STORES.keptSayings, { keyPath: "saying_id" });
      return;
    }
    db.createObjectStore(PROFILE_STORES.daysDone, { keyPath: "key" });
    db.createObjectStore(PROFILE_STORES.prefs);
    db.createObjectStore(PROFILE_STORES.syncQueue, { keyPath: "client_event_id" });
    db.createObjectStore(PROFILE_STORES.progress);
    db.createObjectStore(PROFILE_STORES.resume, { keyPath: "key" });
    db.createObjectStore(PROFILE_STORES.personal);
    db.createObjectStore(PROFILE_STORES.faithSeen, { keyPath: "id" });
    db.createObjectStore(PROFILE_STORES.keptSayings, { keyPath: "saying_id" });
  });
}

export async function readPrefs(profileId: string): Promise<Prefs> {
  const stored = await getValue<Partial<Prefs>>(await openProfileDb(profileId), PROFILE_STORES.prefs, "prefs");
  return { ...DEFAULT_PREFS, ...stored };
}

export async function writePrefs(profileId: string, change: Partial<Prefs>): Promise<Prefs> {
  const prefs = { ...(await readPrefs(profileId)), ...change };
  await putValue(await openProfileDb(profileId), PROFILE_STORES.prefs, prefs, "prefs");
  return prefs;
}

export async function readProgress(profileId: string): Promise<ProgressCache> {
  const stored = await getValue<ProgressCache>(await openProfileDb(profileId), PROFILE_STORES.progress, "progress");
  return { ...EMPTY_PROGRESS, ...stored };
}

export async function readResume(profileId: string, path: string, dayNumber: number): Promise<LessonResume | undefined> {
  return getValue<LessonResume>(await openProfileDb(profileId), PROFILE_STORES.resume, dayKey(path, dayNumber));
}

/** Keys "{path}:{n}" of the Days with a lesson half-way (RF-10 CA4), every Trilha. */
export async function readResumeKeys(profileId: string): Promise<string[]> {
  const db = await openProfileDb(profileId);
  const keys = await request(db.transaction(PROFILE_STORES.resume).objectStore(PROFILE_STORES.resume).getAllKeys());
  return keys.map(String);
}

export async function writeResume(profileId: string, resume: LessonResume): Promise<void> {
  await putValue(await openProfileDb(profileId), PROFILE_STORES.resume, resume);
}

/** Rest Days done (RN-27), as keys "{path}:{n}" of every Trilha: device-only, never overwritten by a sync. */
export async function readDaysDone(profileId: string): Promise<string[]> {
  const db = await openProfileDb(profileId);
  const keys = await request(db.transaction(PROFILE_STORES.daysDone).objectStore(PROFILE_STORES.daysDone).getAllKeys());
  return keys.map(String);
}

/** Rest Days done (RN-27) with their instant (IJ-19). `done_at` is null on records migrated from v1. */
export async function readDayDoneRecords(profileId: string): Promise<DayDoneRecord[]> {
  return getAllValues<DayDoneRecord>(await openProfileDb(profileId), PROFILE_STORES.daysDone);
}

/**
 * Durable mission history for the Árvore (RN-12): every mission with a Fiz or Tentei ever marked on this device. It
 * lives in progress_cache, not in the sync queue, so a sync that empties the queue (E8) never takes a root away (I5).
 */
export async function readMissionHistory(profileId: string): Promise<{ readonly missionCode: string; readonly status: MissionDone }[]> {
  return missionHistoryOf((await readProgress(profileId)).missions);
}

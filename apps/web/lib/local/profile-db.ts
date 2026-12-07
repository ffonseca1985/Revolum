import type { PackItem } from "@evolum/content/domain";
import type { CompetencyProgress, LessonVariant } from "@evolum/learning/domain";
import { getValue, openDatabase, putValue, request } from "./idb";

/**
 * `evolum-profile-{profile_id}` (§7.2): one database per device profile, so switching profiles shows nothing of the
 * other (RF-06 CA1). Stores: days_done, prefs, sync_queue, progress_cache, lesson_resume, personal, faith_seen.
 * Nothing is sent in E6: the sync queue only fills (RF-02 CA2).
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

export type MissionStatus = "fiz" | "tentei" | "nao_deu";

/** Local copy of progress (§7.2 `progress_cache`). For the Visitor it is the only copy. */
export interface ProgressCache {
  /**
   * Frozen XP (I48, RN-135 item 6): the XP an E6 build already kept on this device stays here, never read, never
   * written, never migrated. Typed locally on purpose: apps/web imports nothing of rewards.ts.
   */
  readonly xp?: unknown;
  readonly competencies: Readonly<Record<string, CompetencyProgress>>;
  readonly review_sources: Readonly<Record<string, readonly ReviewSource[]>>;
  /** Lesson Days done, by day number. */
  readonly lessons: Readonly<Record<string, { readonly variant: LessonVariant; readonly done_on: string }>>;
  readonly missions: Readonly<Record<string, { readonly day_number: number; readonly status: MissionStatus | null }>>;
  /** Labels of the competencies seen in packs, for "Você praticou" and Praticar. */
  readonly labels: Readonly<Record<string, string>>;
}

export const EMPTY_PROGRESS: ProgressCache = { competencies: {}, review_sources: {}, lessons: {}, missions: {}, labels: {} };

export interface Prefs {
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
}

const DEFAULT_PREFS: Prefs = {
  learn_mode: "listen_and_read",
  font_size: "A",
  calm_mode: false,
  focus: null,
  daily_minutes: null,
  onboarding_start_seen: false,
  onboarding_after_lesson_seen: false,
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
} as const;

export function openProfileDb(profileId: string): Promise<IDBDatabase> {
  return openDatabase(`evolum-profile-${profileId}`, 1, (db) => {
    db.createObjectStore(PROFILE_STORES.daysDone, { keyPath: "day_number" });
    db.createObjectStore(PROFILE_STORES.prefs);
    db.createObjectStore(PROFILE_STORES.syncQueue, { keyPath: "client_event_id" });
    db.createObjectStore(PROFILE_STORES.progress);
    db.createObjectStore(PROFILE_STORES.resume, { keyPath: "day_number" });
    db.createObjectStore(PROFILE_STORES.personal);
    db.createObjectStore(PROFILE_STORES.faithSeen, { keyPath: "id" });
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

export async function readResume(profileId: string, dayNumber: number): Promise<LessonResume | undefined> {
  return getValue<LessonResume>(await openProfileDb(profileId), PROFILE_STORES.resume, dayNumber);
}

export async function writeResume(profileId: string, resume: LessonResume): Promise<void> {
  await putValue(await openProfileDb(profileId), PROFILE_STORES.resume, resume);
}

/** Rest Days done (RN-27): device-only, never overwritten by a sync. */
export async function readDaysDone(profileId: string): Promise<number[]> {
  const db = await openProfileDb(profileId);
  const keys = await request(db.transaction(PROFILE_STORES.daysDone).objectStore(PROFILE_STORES.daysDone).getAllKeys());
  return keys.map(Number);
}

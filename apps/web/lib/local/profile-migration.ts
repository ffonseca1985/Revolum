import { dayKey, DEFAULT_PATH } from "../path/days";

/**
 * Pure part of the migration of `evolum-profile-{id}` from version 1 (one Trilha, keys by day number) to version 2
 * (keys "{path_code}:{day_number}", RN-112). Every v1 record belongs to Renovar a Mente. Nothing is dropped: a Day done,
 * a lesson half-way, a mission ever marked Fiz or Tentei stay (I4, I5). The IndexedDB plumbing is in profile-db.ts.
 */

export type MissionStatus = "fiz" | "tentei" | "nao_deu";
/** The last Fiz or Tentei ever marked: a later "Não deu" never erases it (RN-12). */
export type MissionDone = "fiz" | "tentei";

/** A mission of the device (`progress_cache.missions[code]`). */
export interface MissionRecord {
  readonly path: string;
  readonly day_number: number;
  readonly status: MissionStatus | null;
  readonly ever_done: MissionDone | null;
}

/** `days_done` record of version 2: a Day of pause done (RN-27). */
export interface DayDoneRecord {
  readonly key: string;
  readonly path: string;
  readonly day_number: number;
  readonly done_on: string;
  /** Instant it was done (IJ-19), for the real order of the Caderno de descobertas. Null for a v1 record: v1 kept only the day. */
  readonly done_at: string | null;
}

interface DayDoneV1 {
  readonly day_number: number;
  readonly done_on: string;
}

interface ProgressV1 {
  readonly lessons?: Readonly<Record<string, unknown>>;
  readonly missions?: Readonly<Record<string, { readonly day_number: number; readonly status: MissionStatus | null }>>;
}

/** Only the fields of a queued mission mark that the migration reads. */
interface QueuedMark {
  readonly type?: unknown;
  readonly payload?: { readonly mission_code?: unknown; readonly status?: unknown };
}

export function migrateDayDoneV1(record: DayDoneV1): DayDoneRecord {
  return { key: dayKey(DEFAULT_PATH, record.day_number), path: DEFAULT_PATH, day_number: record.day_number, done_on: record.done_on, done_at: null };
}

/** A v1 `lesson_resume` record gets its Trilha and key; every other field stays as it was. */
export function migrateResumeV1<T extends { readonly day_number: number }>(record: T): T & { readonly key: string; readonly path: string } {
  return { ...record, key: dayKey(DEFAULT_PATH, record.day_number), path: DEFAULT_PATH };
}

const isDone = (status: unknown): status is MissionDone => status === "fiz" || status === "tentei";

/**
 * `progress_cache` v1 → v2: `lessons` by "{path}:{n}"; each mission gets its Trilha and `ever_done`, taken from its
 * status and from the marks still waiting in the sync queue (a Tentei followed by a Não deu keeps the Tentei).
 * Every other field, the frozen legacy field of RN-135 item 6 included, is carried over untouched by the spread.
 */
export function migrateProgressV1<T extends ProgressV1>(
  progress: T,
  queued: readonly unknown[],
): Omit<T, "lessons" | "missions"> & { readonly lessons: Record<string, unknown>; readonly missions: Record<string, MissionRecord> } {
  const everDone = new Map<string, MissionDone>();
  for (const event of queued as readonly QueuedMark[]) {
    const code = event.payload?.mission_code;
    if (event.type === "mission_status" && typeof code === "string" && isDone(event.payload?.status)) everDone.set(code, event.payload.status);
  }
  const lessons = Object.fromEntries(Object.entries(progress.lessons ?? {}).map(([day, value]) => [dayKey(DEFAULT_PATH, Number(day)), value]));
  const missions = Object.fromEntries(
    Object.entries(progress.missions ?? {}).map(([code, mission]): [string, MissionRecord] => [
      code,
      {
        path: DEFAULT_PATH,
        day_number: mission.day_number,
        status: mission.status,
        ever_done: isDone(mission.status) ? mission.status : (everDone.get(code) ?? null),
      },
    ]),
  );
  return { ...progress, lessons, missions };
}

/** The missions with a Fiz or Tentei ever marked (RN-12), as the Árvore reads them. */
export function missionHistoryOf(
  missions: Readonly<Record<string, Pick<MissionRecord, "ever_done">>>,
): { readonly missionCode: string; readonly status: MissionDone }[] {
  return Object.entries(missions).flatMap(([missionCode, mission]) => (mission.ever_done ? [{ missionCode, status: mission.ever_done }] : []));
}

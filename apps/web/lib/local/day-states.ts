import type { LessonPack } from "@evolum/content/domain";
import { suggestNextDay } from "@evolum/learning/domain";
import type { PublishedDayPack } from "../packs/pack-client";
import { openProfileDb, PROFILE_STORES, readDaysDone, readProgress, type ProgressCache } from "./profile-db";
import { request } from "./idb";

export type DayState = "not_started" | "in_progress" | "done";

export interface DayOverview {
  readonly dayNumber: number;
  readonly pack: LessonPack | null;
  readonly state: DayState;
}

export interface LearnerOverview {
  readonly days: readonly DayOverview[];
  /** RN-26. */
  readonly suggested: number | null;
  readonly progress: ProgressCache | null;
}

/** State of every published Day for one profile, and the suggestion of Hoje (RN-26). */
export async function learnerOverview(profileId: string | null, published: readonly PublishedDayPack[]): Promise<LearnerOverview> {
  const progress = profileId ? await readProgress(profileId) : null;
  const restDone = new Set(profileId ? await readDaysDone(profileId) : []);
  const resumed = new Set<number>(
    profileId ? ((await request((await openProfileDb(profileId)).transaction(PROFILE_STORES.resume).objectStore(PROFILE_STORES.resume).getAllKeys())) as number[]) : [],
  );
  const done = new Set<number>([...restDone, ...Object.keys(progress?.lessons ?? {}).map(Number)]);
  const days = published.map(({ dayNumber, pack }) => ({
    dayNumber,
    pack,
    state: (done.has(dayNumber) ? "done" : resumed.has(dayNumber) ? "in_progress" : "not_started") as DayState,
  }));
  const suggested = suggestNextDay(
    published.map(({ dayNumber, pack }) => ({ dayNumber, contentWarning: pack?.lesson?.content_warning ?? false })),
    done,
  );
  return { days, suggested, progress };
}

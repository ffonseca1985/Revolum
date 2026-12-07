import type { LessonPack } from "@evolum/content/domain";
import { suggestNextDay } from "@evolum/learning/domain";
import type { PublishedDayPack } from "../packs/pack-client";
import { dayKey } from "../path/days";
import { readDaysDone, readProgress, readResumeKeys, type ProgressCache } from "./profile-db";

export type DayState = "not_started" | "in_progress" | "done";

export interface DayOverview {
  readonly path: string;
  readonly dayNumber: number;
  readonly pack: LessonPack | null;
  readonly state: DayState;
}

export interface LearnerOverview {
  readonly days: readonly DayOverview[];
  /** RN-26, among the Days given (one Trilha: the Trilha ativa). */
  readonly suggested: number | null;
  readonly progress: ProgressCache | null;
}

/** Keys "{path}:{n}" of every Day done on this device, lesson or pause, of every Trilha. */
async function doneDayKeys(profileId: string): Promise<Set<string>> {
  const [progress, restDone] = await Promise.all([readProgress(profileId), readDaysDone(profileId)]);
  return new Set([...restDone, ...Object.keys(progress.lessons)]);
}

/** State of each published Day given, for one profile, and the suggestion of Hoje (RN-26). */
export async function learnerOverview(profileId: string | null, published: readonly PublishedDayPack[]): Promise<LearnerOverview> {
  const progress = profileId ? await readProgress(profileId) : null;
  const done = profileId ? await doneDayKeys(profileId) : new Set<string>();
  const resumed = new Set(profileId ? await readResumeKeys(profileId) : []);
  const days = published.map(({ path, dayNumber, pack }) => {
    const key = dayKey(path, dayNumber);
    return { path, dayNumber, pack, state: (done.has(key) ? "done" : resumed.has(key) ? "in_progress" : "not_started") as DayState };
  });
  const suggested = suggestNextDay(
    published.map(({ dayNumber, pack }) => ({ dayNumber, contentWarning: pack?.lesson?.content_warning ?? false })),
    new Set(days.filter((day) => day.state === "done").map((day) => day.dayNumber)),
  );
  return { days, suggested, progress };
}

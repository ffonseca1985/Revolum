import type { LessonPack } from "@evolum/content/domain";
import {
  isDue,
  isLessonComplete,
  newCompetencyProgress,
  pickDueCompetency,
  recordCompetencyAnswer,
  type CompetencyProgress,
  type LessonVariant,
} from "@evolum/learning/domain";
import { dayKey } from "../path/days";
import { localCalendarDay, uuidv7 } from "./ids";
import { liveReviewSources } from "./review-sources";
import { committed, request } from "./idb";
import {
  EMPTY_PROGRESS,
  openProfileDb,
  PROFILE_STORES,
  readProgress,
  type DayDoneRecord,
  type FirstAnswer,
  type LessonResume,
  type MissionRecord,
  type MissionStatus,
  type ProgressCache,
  type QueuedEvent,
  type ReviewPlan,
  type ReviewSource,
} from "./profile-db";

/**
 * Local attempts of the Visitor (E6). The rules come from @evolum/learning/domain, the same code the server runs
 * (§8.8); this module only reads and writes IndexedDB. Each completion is one transaction over progress_cache,
 * sync_queue and lesson_resume. XP is frozen (I48, RN-135): nothing here computes or writes it; a legacy `xp` field
 * already on the device is carried over untouched by the spreads below and never read.
 */

const stripInstance = ({ instance: _instance, ...answer }: FirstAnswer) => answer;

/** RF-13: the review slot of a new lesson attempt: the most overdue due competency, with an item to replay. */
export function planReview(progress: ProgressCache, today: string, attemptId: string, exclude: readonly string[]): ReviewPlan | null {
  const due = pickDueCompetency(Object.values(progress.competencies), today, exclude);
  if (!due) return null;
  // RN-34b: never a new Item from a retired Template version.
  const sources = liveReviewSources(progress.review_sources[due.code] ?? []);
  if (sources.length === 0) return null;
  // Deterministic pick among the competency's items (generated items differ by seed anyway).
  const source = sources[Number.parseInt(attemptId.replaceAll("-", "").slice(-6), 16) % sources.length];
  return source ? { competency: due.code, source } : null;
}

export async function startLessonAttempt(profileId: string, pack: LessonPack, contentHash: string, variant: LessonVariant): Promise<LessonResume> {
  const attemptId = uuidv7();
  const progress = await readProgress(profileId);
  const own = pack.competencies.map((c) => c.code);
  return {
    key: dayKey(pack.path, pack.day_number),
    path: pack.path,
    day_number: pack.day_number,
    content_hash: contentHash,
    attempt_id: attemptId,
    started_at: new Date().toISOString(),
    variant,
    step: 0,
    answers: {},
    review: planReview(progress, localCalendarDay(), attemptId, own),
  };
}

const sourceKey = ({ item, origin_hash }: ReviewSource) =>
  item.source === "template" ? `${item.template.code}@${item.template.version}` : `${origin_hash}:${item.slot}`;

function withSources(progress: ProgressCache, pack: LessonPack, contentHash: string): ProgressCache {
  const sources = { ...progress.review_sources };
  const labels = { ...progress.labels };
  const competencies = { ...progress.competencies };
  for (const competency of pack.competencies) {
    labels[competency.code] = competency.label;
    competencies[competency.code] ??= newCompetencyProgress(competency.code, competency.reviewable);
    if (!competency.reviewable) continue;
    const fresh: ReviewSource[] = (pack.lesson?.items ?? [])
      .filter((item) => item.competency === competency.code && item.activity_kind === "knowledge")
      .map((item) => ({ origin_hash: contentHash, item, regime: pack.regime, confessional: pack.confessional }));
    // A generated item replays with any seed, so one per template version is enough.
    const byKey = new Map([...(sources[competency.code] ?? []), ...fresh].map((s) => [sourceKey(s), s]));
    sources[competency.code] = [...byKey.values()];
  }
  return { ...progress, review_sources: sources, labels, competencies };
}

function applyAnswer(competencies: Record<string, CompetencyProgress>, answer: FirstAnswer, today: string, advanceSchedule: boolean) {
  const code = answer.competency;
  if (!code) return;
  const current = competencies[code];
  if (!current) return;
  competencies[code] = recordCompetencyAnswer(current, {
    correct: answer.is_correct,
    dontKnow: answer.dont_know,
    on: today,
    instance: answer.instance,
    advanceSchedule,
  });
}

export interface LessonOutcome {
  readonly practiced: string[];
  /** True when this was the profile's first lesson done (RF-03, RF-30 CA5). */
  readonly firstLesson: boolean;
}

/** Ends a lesson attempt: queues it (RF-30), updates competencies (RN-20, RN-21). */
export async function completeLesson(profileId: string, pack: LessonPack, resume: LessonResume): Promise<LessonOutcome> {
  const lesson = pack.lesson;
  if (!lesson) throw new Error("not a lesson");
  const answered = Object.values(resume.answers);
  const slots = lesson.items.map((item) => ({ slot: item.slot, activityKind: item.activity_kind }));
  if (!isLessonComplete(slots, lesson.short_slots, resume.variant, answered.filter((a) => a.purpose === "core").map((a) => a.slot))) {
    throw new Error("lesson not complete");
  }
  const today = localCalendarDay();
  const db = await openProfileDb(profileId);
  const tx = db.transaction([PROFILE_STORES.progress, PROFILE_STORES.syncQueue, PROFILE_STORES.resume], "readwrite");
  const progressStore = tx.objectStore(PROFILE_STORES.progress);
  const before = { ...EMPTY_PROGRESS, ...((await request(progressStore.get("progress"))) as ProgressCache | undefined) };
  const firstLesson = Object.keys(before.lessons).length === 0;
  let progress = withSources(before, pack, resume.content_hash);

  const competencies = { ...progress.competencies };
  for (const answer of answered) applyAnswer(competencies, answer, today, true);

  const key = dayKey(pack.path, pack.day_number);
  const mission: MissionRecord = progress.missions[pack.mission.code] ?? { path: pack.path, day_number: pack.day_number, status: null, ever_done: null };
  progress = {
    ...progress,
    competencies,
    lessons: { ...progress.lessons, [key]: { variant: resume.variant, done_on: today, done_at: new Date().toISOString() } },
    missions: { ...progress.missions, [pack.mission.code]: mission },
  };
  progressStore.put(progress, "progress");
  const event: QueuedEvent = {
    client_event_id: uuidv7(),
    type: "attempt",
    payload: {
      attempt_id: resume.attempt_id,
      kind: "lesson",
      path: pack.path,
      day_number: pack.day_number,
      content_hash: resume.content_hash,
      variant: resume.variant,
      started_at: resume.started_at,
      finished_at: new Date().toISOString(),
      // Knowledge items only: discernment never leaves the device (RF-12 CA1).
      answers: answered.sort((a, b) => a.slot - b.slot).map(stripInstance),
    },
  };
  tx.objectStore(PROFILE_STORES.syncQueue).put(event);
  tx.objectStore(PROFILE_STORES.resume).delete(key);
  await committed(tx);

  const practiced = [...new Set(answered.flatMap((a) => (a.competency ? [progress.labels[a.competency] ?? a.competency] : [])))];
  return { practiced, firstLesson };
}

export interface ReviewOutcome {
  readonly wasDue: boolean;
}

/** RN-29a: a standalone review (`kind: review`, slot 99), from Praticar or on a Day of pause. */
export async function completeReview(profileId: string, plan: ReviewPlan, attemptId: string, startedAt: string, answer: FirstAnswer): Promise<ReviewOutcome> {
  const today = localCalendarDay();
  const db = await openProfileDb(profileId);
  const tx = db.transaction([PROFILE_STORES.progress, PROFILE_STORES.syncQueue], "readwrite");
  const progressStore = tx.objectStore(PROFILE_STORES.progress);
  const progress = { ...EMPTY_PROGRESS, ...((await request(progressStore.get("progress"))) as ProgressCache | undefined) };
  const current = progress.competencies[plan.competency];
  const wasDue = current ? isDue(current, today) : false;
  const competencies = { ...progress.competencies };
  applyAnswer(competencies, answer, today, wasDue);
  progressStore.put({ ...progress, competencies }, "progress");
  const event: QueuedEvent = {
    client_event_id: uuidv7(),
    type: "attempt",
    payload: {
      attempt_id: attemptId,
      kind: "review",
      path: "",
      day_number: null,
      content_hash: plan.source.origin_hash,
      variant: null,
      started_at: startedAt,
      finished_at: new Date().toISOString(),
      answers: [stripInstance(answer)],
    },
  };
  tx.objectStore(PROFILE_STORES.syncQueue).put(event);
  await committed(tx);
  return { wasDue };
}

/**
 * RF-15: Fiz, Tentei or Não deu. Never XP (I48); the queued payload has no text (CA1). `ever_done` keeps the last Fiz
 * or Tentei: a later Não deu changes the status, never the history (RN-12, I5).
 */
export async function markMission(profileId: string, missionCode: string, path: string, dayNumber: number, status: MissionStatus): Promise<void> {
  const db = await openProfileDb(profileId);
  const tx = db.transaction([PROFILE_STORES.progress, PROFILE_STORES.syncQueue], "readwrite");
  const progressStore = tx.objectStore(PROFILE_STORES.progress);
  const progress = { ...EMPTY_PROGRESS, ...((await request(progressStore.get("progress"))) as ProgressCache | undefined) };
  const before = progress.missions[missionCode];
  const ever_done = status === "nao_deu" ? (before?.ever_done ?? null) : status;
  const mission: MissionRecord = { path, day_number: dayNumber, status, ever_done };
  progressStore.put({ ...progress, missions: { ...progress.missions, [missionCode]: mission } }, "progress");
  const id = uuidv7();
  const event: QueuedEvent = { client_event_id: id, type: "mission_status", payload: { mission_code: missionCode, status, client_event_id: id, occurred_at: new Date().toISOString() } };
  tx.objectStore(PROFILE_STORES.syncQueue).put(event);
  await committed(tx);
}

/** RN-27: a Day of pause is done when the person taps "Seguir". Device only: no attempt, no XP. */
export async function markRestDayDone(profileId: string, path: string, dayNumber: number): Promise<void> {
  const db = await openProfileDb(profileId);
  const tx = db.transaction(PROFILE_STORES.daysDone, "readwrite");
  const record: DayDoneRecord = { key: dayKey(path, dayNumber), path, day_number: dayNumber, done_on: localCalendarDay(), done_at: new Date().toISOString() };
  tx.objectStore(PROFILE_STORES.daysDone).put(record);
  await committed(tx);
}

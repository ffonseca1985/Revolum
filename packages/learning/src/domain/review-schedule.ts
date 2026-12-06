import { addCalendarDays } from "./calendar.ts";

/** RN-21: intervals of the spaced review, in calendar days. */
export const REVIEW_INTERVALS: readonly number[] = [1, 3, 7, 16, 35];

/** One correct answer that may count for mastery (RN-20). */
export interface CorrectMark {
  /** Calendar day of the answer. */
  readonly on: string;
  /** Instance key: "template@version#seed" for a generated item, the item id for an authored one. */
  readonly instance: string;
}

/** What the person has done with one competency (`competency_state`; on the device, for the Visitor). */
export interface CompetencyProgress {
  readonly code: string;
  /** RN-29: only reviewable competencies enter the review, reach mastery and grow a leaf. */
  readonly reviewable: boolean;
  /** Index in REVIEW_INTERVALS of the current interval; null before any answer that counts for the schedule. */
  readonly step: number | null;
  /** Next review day; null when not scheduled (not reviewable, or never answered). */
  readonly nextReviewOn: string | null;
  /** Calendar day the schedule last moved: it advances at most once per day. */
  readonly scheduledOn: string | null;
  readonly correctMarks: readonly CorrectMark[];
  /** RN-20. Never goes back once true (RN-15). */
  readonly mastered: boolean;
}

export interface CompetencyAnswer {
  readonly correct: boolean;
  /** "Não sei": an error for the schedule and nothing else (RN-21). */
  readonly dontKnow: boolean;
  readonly on: string;
  readonly instance: string;
  /** False for Praticar on a competency that is not due (RN-29a): the answer counts for mastery only. */
  readonly advanceSchedule: boolean;
}

/** Keeps the list short: two marks on different days with different instances are all mastery needs. */
const MAX_MARKS = 8;

export function newCompetencyProgress(code: string, reviewable: boolean): CompetencyProgress {
  return { code, reviewable, step: null, nextReviewOn: null, scheduledOn: null, correctMarks: [], mastered: false };
}

/** True when the competency is due for review on `today` (`next_review_on <= today`). */
export function isDue(progress: CompetencyProgress, today: string): boolean {
  return progress.reviewable && progress.nextReviewOn !== null && progress.nextReviewOn <= today;
}

/**
 * Applies the first answer of a slot to a competency (RN-20, RN-21, RN-29, RN-29a).
 * Correct: the interval advances 1, 3, 7, 16, 35 days (the first correct answer schedules +1 day).
 * Wrong or "Não sei": the interval goes back to 1 day.
 * Several items of the same competency on one calendar day advance the interval once; an error that day still
 * sends it back to 1 (a lesson with three items is one day of practice, not three).
 * A non-reviewable competency is only marked as practiced: no schedule, no mastery.
 */
export function recordCompetencyAnswer(progress: CompetencyProgress, answer: CompetencyAnswer): CompetencyProgress {
  if (!progress.reviewable) return progress;
  const right = answer.correct && !answer.dontKnow;
  let { step, nextReviewOn, scheduledOn } = progress;
  const alreadyAdvancedToday = scheduledOn === answer.on;
  if (answer.advanceSchedule && !(right && alreadyAdvancedToday)) {
    step = right ? (step === null ? 0 : Math.min(step + 1, REVIEW_INTERVALS.length - 1)) : 0;
    nextReviewOn = addCalendarDays(answer.on, REVIEW_INTERVALS[step] ?? 1);
    scheduledOn = answer.on;
  }
  let { correctMarks, mastered } = progress;
  if (right) {
    mastered = mastered || correctMarks.some((mark) => mark.on !== answer.on && mark.instance !== answer.instance);
    if (!correctMarks.some((mark) => mark.on === answer.on && mark.instance === answer.instance)) {
      correctMarks = [...correctMarks, { on: answer.on, instance: answer.instance }].slice(-MAX_MARKS);
    }
  }
  return { ...progress, step, nextReviewOn, scheduledOn, correctMarks, mastered };
}

/**
 * RF-13: the competency of the review slot of a lesson: the most overdue reviewable competency due on `today`,
 * or null. Ties go to the code, so the choice is deterministic.
 */
export function pickDueCompetency(progress: readonly CompetencyProgress[], today: string, exclude: readonly string[] = []): CompetencyProgress | null {
  const due = progress.filter((p) => isDue(p, today) && !exclude.includes(p.code));
  due.sort((a, b) => (a.nextReviewOn ?? "").localeCompare(b.nextReviewOn ?? "") || a.code.localeCompare(b.code));
  return due[0] ?? null;
}

/** RN-29a: Praticar offers only reviewable competencies the person has already practiced. */
export function practicableCompetencies(progress: readonly CompetencyProgress[]): CompetencyProgress[] {
  return progress.filter((p) => p.reviewable).sort((a, b) => a.code.localeCompare(b.code));
}

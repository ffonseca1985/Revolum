/** Pure domain of @evolum/learning: no I/O, no framework, no database, no other domain. */
export const BOUNDED_CONTEXT = "learning";

export { gradeAuthoredItem, type AuthoredAnswerKey, type AuthoredGrade } from "./authored-grading.ts";
export { addCalendarDays, isCalendarDay } from "./calendar.ts";
export { suggestNextDay, type PublishedDay } from "./day-suggestion.ts";
export { isLessonComplete, recordFirstAnswer, requiredSlots, type LessonSlot, type LessonVariant } from "./lesson-completion.ts";
export {
  isDue,
  newCompetencyProgress,
  pickDueCompetency,
  practicableCompetencies,
  recordCompetencyAnswer,
  REVIEW_INTERVALS,
  type CompetencyAnswer,
  type CompetencyProgress,
  type CorrectMark,
} from "./review-schedule.ts";

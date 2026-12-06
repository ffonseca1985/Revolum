import { describe, expect, it } from "vitest";
import {
  addCalendarDays,
  gradeAuthoredItem,
  isCalendarDay,
  isDue,
  isLessonComplete,
  newCompetencyProgress,
  pickDueCompetency,
  practicableCompetencies,
  recordCompetencyAnswer,
  recordFirstAnswer,
  requiredSlots,
  suggestNextDay,
  type CompetencyAnswer,
  type CompetencyProgress,
} from "./index.ts";

const answer = (on: string, correct: boolean, extra: Partial<CompetencyAnswer> = {}): CompetencyAnswer => ({
  correct,
  dontKnow: false,
  on,
  instance: `i-${on}`,
  advanceSchedule: true,
  ...extra,
});

describe("calendar days", () => {
  it("adds days across months and years", () => {
    expect(addCalendarDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addCalendarDays("2026-02-28", 35)).toBe("2026-04-04");
  });
  it("rejects what is not a day", () => {
    expect(isCalendarDay("2026-02-30")).toBe(false);
    expect(() => addCalendarDays("amanhã", 1)).toThrow(RangeError);
  });
});

describe("review schedule (RN-21, RF-13 CA1)", () => {
  it("first correct answer schedules +1 day, then 3, 7, 16, 35 and stays at 35", () => {
    let p = newCompetencyProgress("troco.completar", true);
    let day = "2026-01-01";
    const gaps: number[] = [];
    for (let i = 0; i < 6; i++) {
      p = recordCompetencyAnswer(p, answer(day, true));
      const next = p.nextReviewOn!;
      gaps.push((Date.parse(next) - Date.parse(day)) / 86_400_000);
      day = next;
    }
    expect(gaps).toEqual([1, 3, 7, 16, 35, 35]);
  });

  it("several right answers on one day advance the interval once; an error that day still resets it", () => {
    let p = newCompetencyProgress("c", true);
    for (let i = 0; i < 3; i++) p = recordCompetencyAnswer(p, answer("2026-01-01", true, { instance: `x${i}` }));
    expect(p.nextReviewOn).toBe("2026-01-02");
    p = recordCompetencyAnswer(p, answer("2026-01-02", true));
    p = recordCompetencyAnswer(p, answer("2026-01-02", true, { instance: "y" }));
    expect(p.nextReviewOn).toBe("2026-01-05");
    expect(recordCompetencyAnswer(p, answer("2026-01-02", false)).nextReviewOn).toBe("2026-01-03");
  });

  it("an error, or Não sei, sends the interval back to 1 day", () => {
    let p = newCompetencyProgress("c", true);
    p = recordCompetencyAnswer(p, answer("2026-01-01", true));
    p = recordCompetencyAnswer(p, answer("2026-01-02", true));
    expect(p.nextReviewOn).toBe("2026-01-05");
    expect(recordCompetencyAnswer(p, answer("2026-01-05", false)).nextReviewOn).toBe("2026-01-06");
    const dontKnow = recordCompetencyAnswer(p, answer("2026-01-05", true, { dontKnow: true }));
    expect(dontKnow.nextReviewOn).toBe("2026-01-06");
    expect(dontKnow.correctMarks).toEqual(p.correctMarks);
  });

  it("Praticar on a competency not due changes no date (RN-29a), but counts for mastery", () => {
    let p = newCompetencyProgress("c", true);
    p = recordCompetencyAnswer(p, answer("2026-01-01", true, { instance: "a" }));
    const practiced = recordCompetencyAnswer(p, answer("2026-01-01", false, { advanceSchedule: false }));
    expect(practiced.nextReviewOn).toBe(p.nextReviewOn);
    expect(practiced.step).toBe(p.step);
    const later = recordCompetencyAnswer(p, answer("2026-01-01", true, { advanceSchedule: false, instance: "b" }));
    expect(later.nextReviewOn).toBe(p.nextReviewOn);
  });

  it("mastery needs right answers on two calendar days with different instances (RN-20) and never goes back", () => {
    let p = newCompetencyProgress("c", true);
    p = recordCompetencyAnswer(p, answer("2026-01-01", true, { instance: "a" }));
    p = recordCompetencyAnswer(p, answer("2026-01-01", true, { instance: "a" }));
    expect(p.mastered).toBe(false);
    p = recordCompetencyAnswer(p, answer("2026-01-02", true, { instance: "a" }));
    expect(p.mastered).toBe(false);
    p = recordCompetencyAnswer(p, answer("2026-01-03", true, { instance: "c" }));
    expect(p.mastered).toBe(true);
    expect(recordCompetencyAnswer(p, answer("2026-01-04", false)).mastered).toBe(true);
  });

  it("a competency that is not reviewable gets no schedule and no mastery (RN-29)", () => {
    const p = newCompetencyProgress("emocao.nomear", false);
    const after = recordCompetencyAnswer(recordCompetencyAnswer(p, answer("2026-01-01", true)), answer("2026-01-02", true, { instance: "x" }));
    expect(after).toEqual(p);
    expect(isDue(after, "2030-01-01")).toBe(false);
    expect(practicableCompetencies([after])).toEqual([]);
  });

  it("the review slot takes the most overdue competency due today", () => {
    const due = (code: string, nextReviewOn: string | null, reviewable = true): CompetencyProgress => ({
      ...newCompetencyProgress(code, reviewable),
      nextReviewOn,
      step: 0,
    });
    const all = [due("b", "2026-01-03"), due("a", "2026-01-02"), due("c", "2026-01-09"), due("d", "2026-01-01", false), due("e", null)];
    expect(pickDueCompetency(all, "2026-01-05")?.code).toBe("a");
    expect(pickDueCompetency(all, "2026-01-05", ["a"])?.code).toBe("b");
    expect(pickDueCompetency(all, "2026-01-01")).toBeNull();
    expect(practicableCompetencies(all).map((p) => p.code)).toEqual(["a", "b", "c", "e"]);
  });
});

describe("lesson completion (RN-02, RN-28)", () => {
  const slots = [
    { slot: 1, activityKind: "knowledge" as const },
    { slot: 2, activityKind: "knowledge" as const },
    { slot: 3, activityKind: "knowledge" as const },
    { slot: 4, activityKind: "discernment" as const },
  ];
  it("full needs every knowledge slot; discernment never counts", () => {
    expect(requiredSlots(slots, [1, 2], "full")).toEqual([1, 2, 3]);
    expect(isLessonComplete(slots, [1, 2], "full", [1, 2])).toBe(false);
    expect(isLessonComplete(slots, [1, 2], "full", [1, 2, 3])).toBe(true);
  });
  it("short needs only short_slots", () => {
    expect(isLessonComplete(slots, [1, 2], "short", [1, 2])).toBe(true);
    expect(isLessonComplete(slots, [1, 2], "short", [1, 99])).toBe(false);
  });
  it("keeps only the first answer of a slot", () => {
    const first = recordFirstAnswer({}, 1, "a");
    expect(recordFirstAnswer(first, 1, "b")).toBe(first);
    expect(recordFirstAnswer(first, 2, "b")).toEqual({ 1: "a", 2: "b" });
  });
});

describe("Hoje suggestion (RN-26)", () => {
  const days = [1, 2, 3, 4].map((dayNumber) => ({ dayNumber, contentWarning: dayNumber === 3 }));
  it("suggests the smallest Day not done; a Day of pause counts once done", () => {
    expect(suggestNextDay(days, new Set())).toBe(1);
    expect(suggestNextDay(days, new Set([1]))).toBe(2);
    expect(suggestNextDay(days, new Set([1, 2]))).toBe(3);
    expect(suggestNextDay(days, new Set([1, 2, 3, 4]))).toBeNull();
  });
  it("does not suggest a Day with a warning once a later Day is done", () => {
    expect(suggestNextDay(days, new Set([1, 2, 4]))).toBeNull();
    expect(suggestNextDay([...days, { dayNumber: 5, contentWarning: false }], new Set([1, 2, 4]))).toBe(5);
  });
});

describe("authored grading", () => {
  it("choice, numeric, true/false with reason and sequence", () => {
    expect(gradeAuthoredItem({ item_type: "choice", options: ["a", "b"], answer: 1 }, "1")).toEqual({ correct: true, errorCode: null, normalized: "1" });
    expect(gradeAuthoredItem({ item_type: "choice", options: ["a", "b"], answer: 1 }, "0").errorCode).toBe("erro_nao_classificado");
    expect(gradeAuthoredItem({ item_type: "choice", options: ["a", "b"], answer: 1 }, "5").errorCode).toBe("resposta_invalida");
    expect(gradeAuthoredItem({ item_type: "numeric", answer: 6.5 }, "R$ 6,50").correct).toBe(true);
    expect(gradeAuthoredItem({ item_type: "numeric", answer: 6.5 }, "seis").errorCode).toBe("resposta_invalida");
    const tf = { item_type: "true_false_reason" as const, answer: false, reasons: ["x", "y"], reason_answer: 1 };
    expect(gradeAuthoredItem(tf, "false|1").correct).toBe(true);
    expect(gradeAuthoredItem(tf, "true|1").correct).toBe(false);
    expect(gradeAuthoredItem(tf, "talvez|1").errorCode).toBe("resposta_invalida");
    const seq = { item_type: "sequence" as const, steps: ["a", "b", "c"] };
    expect(gradeAuthoredItem(seq, "0,1,2").correct).toBe(true);
    expect(gradeAuthoredItem(seq, "1,0,2").correct).toBe(false);
    expect(gradeAuthoredItem(seq, "0,0,2").errorCode).toBe("resposta_invalida");
  });
});

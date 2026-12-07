import { describe, expect, it } from "vitest";
import { applyReward, DAILY_XP_CAP, EMPTY_LEDGER, REWARD_RULES, type LearningFact, type XpLedger } from "./rewards.ts";

const lesson = (day: number, on = "2026-01-01", extra: Partial<LearningFact> = {}): LearningFact => ({
  type: "lesson_completed",
  subjectId: `renovar-a-mente:${day}`,
  occurredOn: on,
  regime: "techne",
  activityKind: "knowledge",
  confessional: false,
  ...extra,
});
const review = (code: string, on = "2026-01-01"): LearningFact => ({ ...lesson(0, on), type: "review_done", subjectId: code });

describe("XP rules (RN-02 to RN-08)", () => {
  it("values are fixed: 10 XP per lesson and per review, no random value (I3)", () => {
    expect(REWARD_RULES.map((r) => [r.code, r.xp, r.period])).toEqual([
      ["lesson_completed", 10, "once"],
      ["review_done", 10, "calendar_day"],
    ]);
  });

  it("a lesson gives 10 XP once per Day forever, even on another day (RN-02)", () => {
    const first = applyReward(EMPTY_LEDGER, lesson(1));
    expect(first).toMatchObject({ outcome: "granted", xp: 10 });
    expect(first.ledger.balance).toBe(10);
    expect(applyReward(first.ledger, lesson(1, "2026-02-01"))).toMatchObject({ outcome: "duplicate", xp: 0 });
  });

  it("a review gives XP once per competency per calendar day (RN-03)", () => {
    const a = applyReward(EMPTY_LEDGER, review("troco.completar"));
    expect(applyReward(a.ledger, review("troco.completar")).outcome).toBe("duplicate");
    expect(applyReward(a.ledger, review("troco.completar", "2026-01-02")).outcome).toBe("granted");
  });

  it("caps the day at 50 XP; a capped grant is never reprocessed (RN-04)", () => {
    let ledger: XpLedger = EMPTY_LEDGER;
    for (let day = 1; day <= 5; day++) ledger = applyReward(ledger, lesson(day)).ledger;
    expect(ledger.daily["2026-01-01"]).toBe(DAILY_XP_CAP);
    const capped = applyReward(ledger, lesson(6));
    expect(capped).toMatchObject({ outcome: "capped", xp: 0 });
    expect(capped.ledger.balance).toBe(50);
    expect(applyReward(capped.ledger, lesson(6, "2026-01-02")).outcome).toBe("duplicate");
  });

  it("gates: no XP for faith study, discernment or confessional content (RN-05, I7)", () => {
    for (const extra of [{ regime: "estudo_fe" }, { regime: "pratica_fe" }, { regime: null }, { activityKind: "discernment" }, { confessional: true }]) {
      expect(applyReward(EMPTY_LEDGER, lesson(1, "2026-01-01", extra))).toMatchObject({ outcome: "not_eligible", xp: 0, ledger: EMPTY_LEDGER });
    }
  });
});

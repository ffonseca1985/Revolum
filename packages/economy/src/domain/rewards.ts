/**
 * XP rules (RN-02 to RN-08), as pure functions shared by the device (Visitor, and the result shown at once) and the
 * server (§8.8). Values are fixed: no random value, multiplier or bonus (I3, RN-06). The client never sends a value
 * (I16): on the server these functions run on facts re-graded there.
 */

/** RN-04: at most 50 XP per person per calendar day. */
export const DAILY_XP_CAP = 50;

export type LearningFactType = "lesson_completed" | "review_done";

export interface RewardRule {
  readonly code: string;
  readonly fact: LearningFactType;
  readonly xp: number;
  /** "once": forever (RN-02); "calendar_day": once per subject per calendar day (RN-03). */
  readonly period: "once" | "calendar_day";
}

/** Initial values of `reward_rule` (RN-02, RN-03). Review and lesson are worth the same (Avot 5:23). */
export const REWARD_RULES: readonly RewardRule[] = [
  { code: "lesson_completed", fact: "lesson_completed", xp: 10, period: "once" },
  { code: "review_done", fact: "review_done", xp: 10, period: "calendar_day" },
];

/** A learning fact, stamped with what the gates need (boundary 4: economy never reads content). */
export interface LearningFact {
  readonly type: LearningFactType;
  /** "{path_code}:{day_number}" for lesson_completed; the competency code for review_done (RN-08). */
  readonly subjectId: string;
  /** Calendar day of the fact, "YYYY-MM-DD". */
  readonly occurredOn: string;
  readonly regime: string | null;
  readonly activityKind: string;
  readonly confessional: boolean;
}

/** XP state of one person: grants already decided, XP per calendar day and the balance. */
export interface XpLedger {
  /** `rule|subject|period` of every grant, capped or not (RN-04: a capped grant is never reprocessed). */
  readonly grants: readonly string[];
  readonly daily: Readonly<Record<string, number>>;
  readonly balance: number;
}

export const EMPTY_LEDGER: XpLedger = { grants: [], daily: {}, balance: 0 };

export type RewardOutcome = "granted" | "capped" | "duplicate" | "not_eligible";

export interface RewardResult {
  readonly ledger: XpLedger;
  readonly outcome: RewardOutcome;
  /** XP added to the balance (0 unless granted). */
  readonly xp: number;
}

/**
 * RN-05 (level 0): XP only for knowledge activities of `techne` or `ethos`, never for confessional content,
 * discernment, faith study or practice, or missions.
 */
export function passesRewardGates(fact: LearningFact): boolean {
  return (fact.regime === "techne" || fact.regime === "ethos") && fact.activityKind === "knowledge" && !fact.confessional;
}

/** Applies one fact: idempotent by rule, subject and period (RN-08), under the daily cap (RN-04). */
export function applyReward(ledger: XpLedger, fact: LearningFact): RewardResult {
  const rule = REWARD_RULES.find((r) => r.fact === fact.type);
  if (!rule || !passesRewardGates(fact)) return { ledger, outcome: "not_eligible", xp: 0 };
  const key = `${rule.code}|${fact.subjectId}|${rule.period === "once" ? "once" : fact.occurredOn}`;
  if (ledger.grants.includes(key)) return { ledger, outcome: "duplicate", xp: 0 };
  const today = ledger.daily[fact.occurredOn] ?? 0;
  const grants = [...ledger.grants, key];
  if (today + rule.xp > DAILY_XP_CAP) return { ledger: { ...ledger, grants }, outcome: "capped", xp: 0 };
  return {
    ledger: { grants, daily: { ...ledger.daily, [fact.occurredOn]: today + rule.xp }, balance: ledger.balance + rule.xp },
    outcome: "granted",
    xp: rule.xp,
  };
}

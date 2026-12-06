/** Pure domain of @evolum/economy: no I/O, no framework, no database, no other domain. */
export const BOUNDED_CONTEXT = "economy";

export {
  applyReward,
  DAILY_XP_CAP,
  EMPTY_LEDGER,
  passesRewardGates,
  REWARD_RULES,
  type LearningFact,
  type LearningFactType,
  type RewardOutcome,
  type RewardResult,
  type RewardRule,
  type XpLedger,
} from "./rewards.ts";

/**
 * @evolum/economy public API. Economy bounded context: XP rules, gates, ledger and tree projection (E9, E10).
 * Other entry points: ./domain (pure rules), ./ports (interfaces), ./composition (wiring).
 */
export { BOUNDED_CONTEXT } from "./domain/index.ts";
export type { EconomyRepositories } from "./ports/index.ts";

/**
 * @evolum/identity public API. Identity bounded context: account, profile, consent, age, deletion and export (E7, E16).
 * Other entry points: ./domain (pure rules), ./ports (interfaces), ./composition (wiring).
 */
export { BOUNDED_CONTEXT } from "./domain/index.ts";
export type { IdentityRepositories } from "./ports/index.ts";

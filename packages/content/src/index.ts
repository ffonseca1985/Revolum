/**
 * @evolum/content public API. Content bounded context: Zod schemas for content, publishing rules, pack compiler and imported catalog (E4).
 * Other entry points: ./domain (pure rules), ./ports (interfaces), ./composition (wiring).
 */
export { BOUNDED_CONTEXT } from "./domain/index.ts";
export type { ContentRepositories } from "./ports/index.ts";

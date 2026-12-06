/**
 * @evolum/content public API. Content bounded context: Zod schemas for content, publishing rules, pack compiler and imported catalog (E4).
 * Other entry points: ./domain (pure rules), ./ports (interfaces), ./composition (wiring).
 */
export { BOUNDED_CONTEXT } from "./domain/index.ts";
export type { ContentImportStore, ContentRepositories } from "./ports/index.ts";
export {
  importContent,
  parseContentFiles,
  runContentBuild,
  runContentCheck,
  type ContentBuildResult,
  type ContentRunInput,
  type TextFile,
} from "./application/index.ts";

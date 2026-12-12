/** Pure domain of @evolum/content: no I/O, no framework, no database, no other domain. */
export const BOUNDED_CONTEXT = "content";

export { ART_BUDGET, ART_ROOT, checkArtBudget, guideArtIssues, svgArtIssues, type ArtFile, type ArtSource } from "./art.ts";
export { evaluateReviewApprovals, latestStates, type ChangedBlock, type PullRequestReview } from "./approvals.ts";
export { contactsExpiringSoon, contactValidityIssues, daysBetween, expiresOn } from "./care.ts";
export { checkContent, type CheckInput, type CheckResult } from "./check.ts";
export { blockHash, canonicalJson, hashOf, sha256Hex } from "./hash.ts";
export { planImport, type ImportPlan, type ImportReview, type ImportSlot, type LessonVersionImport } from "./import-plan.ts";
export { dedupeSchemaIssues, formatIssue, hasErrors, type Issue } from "./issues.ts";
export { dayKey, type ContentModel, type Located, type OptionalBlock, type ParsedFile, type UiSourceFile } from "./model.ts";
export {
  buildPacks,
  PACK_FORMAT,
  selectDays,
  type BuildOptions,
  type BuiltArt,
  type BuiltGuide,
  type BuiltEncounters,
  type EncountersPack,
  type BuiltPack,
  type BuiltTreasure,
  type GuidePack,
  type LessonPack,
  type ManifestPath,
  type PackItem,
  type PackLesson,
  type PackBossFrame,
  type PackDiscovery,
  type PackGuideLine,
  type PackManifest,
  type PackMission,
  type PackOptionalBlock,
  type PackWord,
  type PackReference,
  type TreasurePack,
} from "./pack.ts";
export { contrastRatio, PATH_SYMBOLS, type PathSymbol } from "./path-look.ts";
export { displayReference } from "./references.ts";
export type { Contacts, Flags, HintStep, Reference, Reviewer, Screen } from "./schemas.ts";
export { isPublishable, isSigned, requiredDomains } from "./signatures.ts";
export { isUiSource } from "./terms.ts";
export * from "./vocabulary.ts";

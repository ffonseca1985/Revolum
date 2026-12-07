/**
 * @evolum/items: the item engine (E3). Pure TypeScript, no I/O, no framework. The device player (E6) and the
 * server re-grading (E8) import the same functions from here, so both compute the same instance and verdict.
 */
export { MAX_SEED, fnv1a32, isValidSeed, mulberry32, seedForSlot } from "./random.ts";
export { centsToCanonical, formatMoney, normalizeNumber } from "./number.ts";
export {
  INVALID_RESPONSE,
  UNCLASSIFIED_ERROR,
  type CheckResult,
  type ChoiceOption,
  type Distractor,
  type Explanations,
  type ItemInstance,
  type Level,
  type Template,
  type TemplateItemType,
} from "./template.ts";
export {
  getTemplate,
  gradeResponse,
  isRetired,
  listTemplates,
  templateAudience,
  templateKey,
  type AgeBand,
  type GeneratedItemRef,
} from "./registry.ts";

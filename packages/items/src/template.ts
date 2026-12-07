import { normalizeNumber } from "./number.ts";
import { createRng, isValidSeed, type Rng } from "./random.ts";

/** Level of the math progression (parecer p §2): Nm is N− (below N0), then N0 to N6 (RN-136). RN-33 restricts results up to N1. */
export type Level = "Nm" | "N0" | "N1" | "N2" | "N3" | "N4" | "N5" | "N6";

/** Item types produced by templates (subset of `item_type`, RF-11). */
export type TemplateItemType = "numeric" | "choice";

/** Wrong answer tied to a named error rule (RN-32). */
export interface Distractor {
  /** Canonical number (numeric) or option value (choice). */
  readonly value: string;
  /** How the person sees it ("R$ 7,50", "Sim"). */
  readonly label: string;
  /** Named error rule, e.g. "subtraiu_em_vez_de_somar". Stored in `answer.error_code`. */
  readonly errorCode: string;
}

export interface ChoiceOption {
  readonly value: string;
  readonly label: string;
}

export interface Explanations {
  /** Why the answer is right, in one or two short sentences. Also shown for a wrong answer with no named error. */
  readonly correct: string;
  /** Feedback for each named error (RF-11 CA2). */
  readonly byError: Readonly<Record<string, string>>;
}

/** A concrete item: everything the player shows and everything the grader needs. Deterministic in (code, version, seed). */
export interface ItemInstance {
  readonly templateCode: string;
  readonly templateVersion: number;
  readonly seed: number;
  readonly level: Level;
  readonly itemType: TemplateItemType;
  readonly prompt: string;
  /** Canonical number (numeric) or option value (choice). */
  readonly answer: string;
  readonly answerLabel: string;
  readonly distractors: readonly Distractor[];
  /** Choice items: options in display position. Numeric items: empty. */
  readonly options: readonly ChoiceOption[];
  readonly explanations: Explanations;
  /** Drawn parameters, for worked examples and independent re-computation. */
  readonly params: Readonly<Record<string, number | string | boolean>>;
}

/** Wrong answer whose value matches no named error rule. */
export const UNCLASSIFIED_ERROR = "erro_nao_classificado";
/** Response that is not a number (numeric) or not one of the options (choice). */
export const INVALID_RESPONSE = "resposta_invalida";

export interface CheckResult {
  readonly correct: boolean;
  /** null when correct; a distractor's error code, UNCLASSIFIED_ERROR or INVALID_RESPONSE otherwise. */
  readonly errorCode: string | null;
  /** Canonical response (`answer.response_normalized`); null when it could not be read. */
  readonly normalized: string | null;
}

export interface Template {
  readonly code: string;
  readonly version: number;
  readonly level: Level;
  readonly itemType: TemplateItemType;
  /** Throws RangeError for a seed outside 0..4294967295 (§8.4). */
  generate(seed: number): ItemInstance;
  check(response: string, instance: ItemInstance): CheckResult;
}

/** What a template body returns; `defineTemplate` adds identity, validates and freezes it. */
export interface TemplateDraft {
  readonly prompt: string;
  readonly answer: string;
  readonly answerLabel: string;
  readonly distractors: readonly Distractor[];
  readonly options?: readonly ChoiceOption[];
  readonly explanations: Explanations;
  readonly params: Readonly<Record<string, number | string | boolean>>;
}

interface TemplateDefinition {
  readonly code: string;
  readonly version: number;
  readonly level: Level;
  readonly itemType: TemplateItemType;
  build(rng: Rng): TemplateDraft;
}

function deepFreeze<T>(value: T): T {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    for (const inner of Object.values(value)) deepFreeze(inner);
    Object.freeze(value);
  }
  return value;
}

/** RN-32: a distractor equal to the answer or to another distractor is a generation error. */
function validate(definition: TemplateDefinition, draft: TemplateDraft, seed: number): void {
  const fail = (reason: string) => {
    throw new Error(`${definition.code}@${definition.version} seed ${seed}: ${reason}`);
  };
  const values = [draft.answer, ...draft.distractors.map((d) => d.value)];
  if (new Set(values).size !== values.length) fail("distractor equal to the answer or to another distractor");
  if (definition.itemType === "numeric") {
    if (values.some((v) => normalizeNumber(v) !== v)) fail("numeric value not in canonical form");
    if (draft.options?.length) fail("numeric item with options");
  } else {
    const options = (draft.options ?? []).map((o) => o.value);
    if (options.length < 2 || options.length > 4) fail("choice item needs 2 to 4 options");
    if (options.length !== values.length || !values.every((v) => options.includes(v))) fail("options differ from answer and distractors");
  }
  if (draft.distractors.some((d) => !(d.errorCode in draft.explanations.byError))) fail("error code without explanation");
}

function check(instance: ItemInstance, response: string): CheckResult {
  const normalized = instance.itemType === "numeric" ? normalizeNumber(response) : response.trim();
  if (normalized === null || (instance.itemType === "choice" && !instance.options.some((o) => o.value === normalized))) {
    return { correct: false, errorCode: INVALID_RESPONSE, normalized: null };
  }
  if (normalized === instance.answer) return { correct: true, errorCode: null, normalized };
  const distractor = instance.distractors.find((d) => d.value === normalized);
  return { correct: false, errorCode: distractor?.errorCode ?? UNCLASSIFIED_ERROR, normalized };
}

export function defineTemplate(definition: TemplateDefinition): Template {
  const { code, version, level, itemType } = definition;
  return Object.freeze({
    code,
    version,
    level,
    itemType,
    generate(seed: number): ItemInstance {
      if (!isValidSeed(seed)) throw new RangeError(`seed must be an integer in 0..4294967295, got ${seed}`);
      const draft = definition.build(createRng(seed));
      validate(definition, draft, seed);
      return deepFreeze({
        templateCode: code,
        templateVersion: version,
        seed,
        level,
        itemType,
        prompt: draft.prompt,
        answer: draft.answer,
        answerLabel: draft.answerLabel,
        distractors: draft.distractors,
        options: draft.options ?? [],
        explanations: draft.explanations,
        params: draft.params,
      });
    },
    check(response: string, instance: ItemInstance): CheckResult {
      if (instance.templateCode !== code || instance.templateVersion !== version) {
        throw new Error(`instance of ${instance.templateCode}@${instance.templateVersion} checked by ${code}@${version}`);
      }
      return check(instance, response);
    },
  });
}

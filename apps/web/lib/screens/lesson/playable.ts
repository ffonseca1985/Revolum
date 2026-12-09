import type { LessonPack, PackItem, Screen } from "@evolum/content/domain";
import { getTemplate, INVALID_RESPONSE, mulberry32, seedForSlot, type ItemInstance } from "@evolum/items";
import { gradeAuthoredItem, type LessonVariant } from "@evolum/learning/domain";
import type { FirstAnswer } from "../../local/profile-db";

/**
 * What the player shows for one slot. Generated items come from (template, version, seed) with
 * seed = fnv1a32(attempt_id + ":" + slot) (RN-24); authored items come from the pack. Grading is the same code
 * the server runs (RN-23): @evolum/items for templates, @evolum/learning/domain for authored items.
 */

export type AuthoredPackItem = Extract<PackItem, { source: "authored" }>;
type TemplatePackItem = Extract<PackItem, { source: "template" }>;

export type PlayableItem =
  | {
      readonly kind: "generated";
      readonly slot: number;
      readonly purpose: "core" | "review";
      readonly competency: string | null;
      readonly instance: ItemInstance;
      /** RF-64: how the answer is given; "keypad" unless the Day asks for a dynamic mode. */
      readonly inputMode: "keypad" | "number_line" | "money";
    }
  | {
      readonly kind: "authored";
      readonly slot: number;
      readonly purpose: "core" | "review";
      readonly competency: string | null;
      readonly item: AuthoredPackItem;
      /** Sequence items: display position → step index, shuffled by the slot's seed. */
      readonly order: readonly number[];
    }
  | { readonly kind: "discernment"; readonly slot: number; readonly item: AuthoredPackItem };

export function toPlayable(item: PackItem, attemptId: string, slot: number, purpose: "core" | "review"): PlayableItem | null {
  if (item.source === "template") return generated(item, attemptId, slot, purpose);
  if (item.activity_kind === "discernment") return { kind: "discernment", slot, item };
  const steps = item.steps ?? [];
  const random = mulberry32(seedForSlot(attemptId, slot));
  const order = steps.map((_, index) => index);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j] ?? 0, order[i] ?? 0];
  }
  return { kind: "authored", slot, purpose, competency: item.competency, item, order };
}

function generated(item: TemplatePackItem, attemptId: string, slot: number, purpose: "core" | "review"): PlayableItem | null {
  const template = getTemplate(item.template.code, item.template.version);
  if (!template) return null;
  return {
    kind: "generated",
    slot,
    purpose,
    competency: item.competency,
    instance: template.generate(seedForSlot(attemptId, slot)),
    inputMode: item.input_mode ?? "keypad",
  };
}

export interface Verdict {
  readonly correct: boolean;
  readonly errorCode: string | null;
  readonly normalized: string | null;
  /** RF-11 CA2 and CA3: why it is right, or the explanation of the diagnosed error. */
  readonly explanation: string;
}

type Gradable = Exclude<PlayableItem, { kind: "discernment" }>;

/** Grades a response; null when it cannot be read (a number that is not a number): nothing is recorded then. */
export function gradePlayable(item: Gradable, response: string): Verdict | null {
  if (item.kind === "generated") {
    const template = getTemplate(item.instance.templateCode, item.instance.templateVersion);
    if (!template) return null;
    const result = template.check(response, item.instance);
    if (result.errorCode === INVALID_RESPONSE) return null;
    const explanations = item.instance.explanations;
    const explanation = result.correct ? explanations.correct : (explanations.byError[result.errorCode ?? ""] ?? explanations.correct);
    return { ...result, explanation };
  }
  const result = gradeAuthoredItem(item.item, response);
  if (result.errorCode === INVALID_RESPONSE) return null;
  const chosen = item.item.item_type === "choice" ? Number(result.normalized) : Number.NaN;
  const optionFeedback = !result.correct && Number.isInteger(chosen) ? item.item.option_feedback?.[chosen] : undefined;
  return { ...result, explanation: optionFeedback ?? item.item.explanation ?? "" };
}

const number = (value: number) => String(value).replace(".", ",");

/** The right answer in words, for "Não sei" (RF-11). */
export function answerLabel(item: Gradable): string {
  if (item.kind === "generated") return item.instance.answerLabel;
  const { item_type, answer, options, reasons, reason_answer, steps } = item.item;
  switch (item_type) {
    case "choice":
      return typeof answer === "number" ? (options?.[answer] ?? "") : "";
    case "numeric":
      return typeof answer === "number" ? number(answer) : "";
    case "true_false_reason":
      return `${answer ? "Verdadeiro" : "Falso"}. ${reasons?.[reason_answer ?? 0] ?? ""}`;
    case "sequence":
      return (steps ?? []).join(" → ");
  }
}

export function explanationOf(item: Gradable): string {
  return item.kind === "generated" ? item.instance.explanations.correct : (item.item.explanation ?? "");
}

/** The row kept for the first answer of a slot (RN-28). `response` null means "Não sei". */
export function firstAnswer(item: Gradable, response: string | null, verdict: Verdict | null): FirstAnswer {
  const generatedItem = item.kind === "generated" ? item.instance : null;
  return {
    slot: item.slot,
    purpose: item.purpose,
    competency: item.competency,
    item_ref: generatedItem ? `${generatedItem.templateCode}@${generatedItem.templateVersion}` : item.kind === "authored" ? item.item.id : "",
    seed: generatedItem ? generatedItem.seed : null,
    response_raw: response,
    response_normalized: verdict?.normalized ?? null,
    dont_know: response === null,
    is_correct: verdict?.correct ?? false,
    error_code: verdict?.errorCode ?? null,
    instance: generatedItem ? `${generatedItem.templateCode}@${generatedItem.templateVersion}#${generatedItem.seed}` : item.kind === "authored" ? item.item.id : "",
    answered_at: new Date().toISOString(),
  };
}

export type LessonStep = { readonly type: "screen"; readonly screen: Screen } | { readonly type: "item"; readonly item: PackItem } | { readonly type: "review" };

/**
 * The player's sequence (RF-10): Microlesson screens → Prática → Revisão (slot 99, if planned).
 * The full version plays every item; the 3-minute one, the short screens and the `short_slots` (CA1).
 * A screen `kind: items` marks where the Prática goes; without it, the Prática follows the screens.
 */
export function lessonSteps(pack: LessonPack, variant: LessonVariant, withReview: boolean): LessonStep[] {
  const lesson = pack.lesson;
  if (!lesson) return [];
  const screens = (variant === "full" ? lesson.screens : lesson.short_screens).filter((s) => s.kind !== "forgiveness" && !s.input);
  const items = lesson.items.filter((item) => variant === "full" || lesson.short_slots.includes(item.slot)).map((item) => ({ type: "item" as const, item }));
  const steps: LessonStep[] = [];
  let placed = false;
  for (const screen of screens) {
    if (screen.kind === "items") {
      steps.push(...items);
      placed = true;
    } else steps.push({ type: "screen", screen });
  }
  if (!placed) steps.push(...items);
  if (withReview) steps.push({ type: "review" });
  return steps;
}

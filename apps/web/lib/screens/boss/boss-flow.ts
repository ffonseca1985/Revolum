import type { HintStep, LessonPack } from "@evolum/content/domain";
import type { LessonStep } from "../lesson/playable";

/**
 * Order of a Guardião Day (RF-44, RN-145). Pure, so the player and its tests share it.
 * Aquecimento (slots before `starts_at_slot`, with no frame title, no opening screen and no Microlição before them)
 * → frame title and its 1 to 3 opening screens, the last one announcing the Tesouro → Microlição → frame Items →
 * Revisão. With the Moldura off (RF-56) the frame steps are left out: the Day plays as a common Parada.
 */
export type BossStep = LessonStep | { readonly type: "frame"; readonly index: number };

export function bossSteps(pack: LessonPack, base: readonly LessonStep[], frameOn: boolean): BossStep[] {
  const frame = pack.boss_frame;
  if (!frame) return [...base];
  const warm = (step: LessonStep) => step.type === "item" && step.item.slot < frame.starts_at_slot;
  const opening: BossStep[] = frameOn ? frame.screens.map((_, index) => ({ type: "frame", index })) : [];
  return [...base.filter(warm), ...opening, ...base.filter((step) => !warm(step))];
}

/** Index of the first step inside the frame (the title), or null when the Moldura is off. */
export function frameStart(steps: readonly BossStep[]): number | null {
  const index = steps.findIndex((step) => step.type === "frame");
  return index < 0 ? null : index;
}

/**
 * RN-144 and RF-44: "Me dá uma pista" exists only after the first answer of the slot is recorded ("Não sei" counts),
 * and then reveals the three steps one at a time. `shown` is how many steps are on screen.
 */
export function canAskHint(answered: boolean, shown: number): boolean {
  return answered && shown < 3;
}

/** Text of one hint step. `{ template_explanation: true }` shows the generated Item's whole explanation (RN-115). */
export function hintText(step: HintStep, templateExplanation: string): string {
  return typeof step === "string" ? step : templateExplanation;
}

/** The three steps of a frame slot, or null when the slot has none (Aquecimento, Revisão, discernment). */
export function hintsOf(pack: LessonPack, slot: number): readonly [HintStep, HintStep, HintStep] | null {
  return pack.boss_frame?.hints.find((hint) => hint.slot === slot)?.steps ?? null;
}

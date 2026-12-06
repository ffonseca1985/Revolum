/** RN-02 and RN-28: what makes a lesson attempt complete, and which answer of a slot counts. */

export type LessonVariant = "full" | "short";

export interface LessonSlot {
  readonly slot: number;
  readonly activityKind: "knowledge" | "discernment";
}

/** Slots whose first answer completes the lesson: every knowledge slot (full) or the `short_slots` (short). */
export function requiredSlots(slots: readonly LessonSlot[], shortSlots: readonly number[], variant: LessonVariant): number[] {
  const knowledge = slots.filter((s) => s.activityKind === "knowledge").map((s) => s.slot);
  return variant === "full" ? knowledge : knowledge.filter((slot) => shortSlots.includes(slot));
}

/**
 * RN-02: a lesson is complete when the attempt has the first answer of every required knowledge slot.
 * "Não sei" counts as an answer; being right is not required. The review slot (99) never counts (RN-03).
 */
export function isLessonComplete(slots: readonly LessonSlot[], shortSlots: readonly number[], variant: LessonVariant, answeredSlots: readonly number[]): boolean {
  const required = requiredSlots(slots, shortSlots, variant);
  return required.length > 0 && required.every((slot) => answeredSlots.includes(slot));
}

/** RN-28: a slot keeps only its first answer. Answering again ("Tentar de novo") changes nothing. */
export function recordFirstAnswer<T>(answers: Readonly<Record<number, T>>, slot: number, answer: T): Readonly<Record<number, T>> {
  return slot in answers ? answers : { ...answers, [slot]: answer };
}

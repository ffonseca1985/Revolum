import { INVALID_RESPONSE, normalizeNumber, UNCLASSIFIED_ERROR } from "@evolum/items";

/** The fields of an authored knowledge item that grading needs (the pack carries them; RN-23). */
export interface AuthoredAnswerKey {
  readonly item_type: "numeric" | "choice" | "true_false_reason" | "sequence";
  readonly answer?: number | boolean | undefined;
  readonly options?: readonly string[] | undefined;
  readonly reasons?: readonly string[] | undefined;
  readonly reason_answer?: number | undefined;
  /** Steps in the right order. */
  readonly steps?: readonly string[] | undefined;
}

export interface AuthoredGrade {
  readonly correct: boolean;
  readonly errorCode: string | null;
  readonly normalized: string | null;
}

const asIndex = (text: string) => (/^\d+$/.test(text) ? Number(text) : null);

/**
 * Grades an authored knowledge item, on the device and on the server alike (RN-23). `response` is `response_raw`:
 * choice "2" (option index); numeric the typed text; true_false_reason "true|1" (verdict and reason index);
 * sequence "2,0,1" (step indexes in the order the person tapped; the right order is 0, 1, 2…).
 */
export function gradeAuthoredItem(key: AuthoredAnswerKey, response: string): AuthoredGrade {
  const raw = response.trim();
  const invalid: AuthoredGrade = { correct: false, errorCode: INVALID_RESPONSE, normalized: null };
  const verdict = (correct: boolean, normalized: string): AuthoredGrade => ({ correct, errorCode: correct ? null : UNCLASSIFIED_ERROR, normalized });

  switch (key.item_type) {
    case "numeric": {
      const normalized = normalizeNumber(raw);
      if (normalized === null || typeof key.answer !== "number") return invalid;
      return verdict(normalized === normalizeNumber(String(key.answer)), normalized);
    }
    case "choice": {
      const chosen = asIndex(raw);
      if (chosen === null || chosen >= (key.options?.length ?? 0)) return invalid;
      return verdict(chosen === key.answer, String(chosen));
    }
    case "true_false_reason": {
      const [truth, reason] = raw.split("|");
      const reasonIndex = asIndex(reason ?? "");
      if ((truth !== "true" && truth !== "false") || reasonIndex === null || reasonIndex >= (key.reasons?.length ?? 0)) return invalid;
      return verdict((truth === "true") === key.answer && reasonIndex === key.reason_answer, `${truth}|${reasonIndex}`);
    }
    case "sequence": {
      const steps = key.steps ?? [];
      const order = raw.split(",").map(asIndex);
      if (order.length !== steps.length || order.some((i) => i === null || i >= steps.length) || new Set(order).size !== order.length) return invalid;
      return verdict(order.every((value, position) => value === position), order.join(","));
    }
  }
}

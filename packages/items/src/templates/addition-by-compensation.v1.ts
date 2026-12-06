import { defineTemplate } from "../template.ts";

/**
 * p §10 q3 · Adição por compensação (N1) · numérica.
 * a + b with b ending in 8 or 9 (round b up, then take back) and a carry in the units, so that forgetting the
 * carry gives a distinct wrong answer.
 */
export const additionByCompensationV1 = defineTemplate({
  code: "adicao_compensacao",
  version: 1,
  level: "N1",
  itemType: "numeric",
  build(rng) {
    const a = rng.int(1, 8) * 10 + rng.int(2, 9);
    const b = rng.int(1, 8) * 10 + rng.pick([8, 9]);
    const sum = a + b;
    const rounded = b + 10 - (b % 10);
    const extra = rounded - b;
    const forgotCarry = sum - 10;
    const strategy = `Arredonde ${b} para ${rounded}: ${a} + ${rounded} = ${a + rounded}. Você somou ${extra} a mais, então tire ${extra}: ${sum}.`;
    return {
      prompt: `Quanto é ${a} + ${b}?`,
      answer: String(sum),
      answerLabel: String(sum),
      distractors: [{ value: String(forgotCarry), label: String(forgotCarry), errorCode: "esqueceu_o_vai_um" }],
      explanations: {
        correct: strategy,
        byError: {
          esqueceu_o_vai_um: `Faltou o "vai 1": ${a % 10} + ${b % 10} = ${(a % 10) + (b % 10)}, e 1 vai para as dezenas. Outro jeito: ${strategy}`,
        },
      },
      params: { a, b },
    };
  },
});

import { centsToCanonical, formatMoney } from "../number.ts";
import { defineTemplate } from "../template.ts";

/** Bills and the whole-real part of the prices paid with each (every price ends in ",50"). */
const BILLS = [
  { bill: 10, minReais: 1, maxReais: 8 },
  { bill: 20, minReais: 10, maxReais: 18 },
  { bill: 50, minReais: 20, maxReais: 48 },
] as const;

/**
 * p §10 q2 · Troco por completar (N0) · numérica.
 * Price R$ w,50 paid with one bill. The change is a multiple of R$ 0,50 (RN-33).
 */
export const changeByCompletingV1 = defineTemplate({
  code: "troco_completar",
  version: 1,
  level: "N0",
  itemType: "numeric",
  build(rng) {
    const { bill, minReais, maxReais } = rng.pick(BILLS);
    const priceCents = rng.int(minReais, maxReais) * 100 + 50;
    const billCents = bill * 100;
    const changeCents = billCents - priceCents;
    const roundUpCents = priceCents + 50;
    const steps =
      `De ${formatMoney(priceCents)} até ${formatMoney(roundUpCents)} faltam R$ 0,50. ` +
      `De ${formatMoney(roundUpCents)} até ${formatMoney(billCents)} faltam ${formatMoney(billCents - roundUpCents)}.`;
    const answerLabel = formatMoney(changeCents);
    const borrowCents = changeCents + 100;
    const noCentsCents = changeCents - 50;
    return {
      prompt: `Você comprou ${formatMoney(priceCents)} e pagou com uma nota de ${formatMoney(billCents)}. Qual é o troco?`,
      answer: centsToCanonical(changeCents),
      answerLabel,
      distractors: [
        { value: centsToCanonical(borrowCents), label: formatMoney(borrowCents), errorCode: "errou_o_empresta_um" },
        { value: centsToCanonical(noCentsCents), label: formatMoney(noCentsCents), errorCode: "ignorou_centavos" },
      ],
      explanations: {
        correct: `Complete o valor. ${steps} Troco: ${answerLabel}.`,
        byError: {
          errou_o_empresta_um: `O "empresta 1" se perdeu na conta. Tente completar: ${steps} Troco: ${answerLabel}.`,
          ignorou_centavos: `Faltaram os centavos. ${steps} Troco: ${answerLabel}.`,
        },
      },
      params: { priceCents, billCents },
    };
  },
});

import { centsToCanonical, formatMoney } from "../number.ts";
import { defineTemplate } from "../template.ts";

const GOODS = [
  { one: "Um pacote de café", many: "pacotes" },
  { one: "Uma caixa de leite", many: "caixas" },
  { one: "Um sabonete", many: "sabonetes" },
] as const;

/**
 * p §10 q4 · Multiplicação por decomposição (N2) · numérica.
 * n × R$ (k − 0,10) = n × k reais minus n × R$ 0,10 (6 × R$ 4,90 = R$ 29,40). Same generator as v1; only the level
 * changes: multiplying a price with dimes is decimal work, N2 (parecer p da rodada 2026-12-06, §5). At N2, RN-33 does
 * not ask for round half-reais, so no exception remains.
 */
export const multiplicationByDecompositionV2 = defineTemplate({
  code: "mult_decomposicao",
  version: 2,
  level: "N2",
  itemType: "numeric",
  build(rng) {
    const good = rng.pick(GOODS);
    const roundReais = rng.int(2, 9);
    const quantity = rng.int(3, 9);
    const priceCents = roundReais * 100 - 10;
    const totalCents = quantity * priceCents;
    const roundTotalCents = quantity * roundReais * 100;
    const takeBackCents = quantity * 10;
    // Reais and the 90 cents multiplied apart and written side by side: 6 × 4 = 24 and 6 × 9 = 54 -> "24,54".
    const splitCents = quantity * (roundReais - 1) * 100 + quantity * 9;
    const noCentsCents = totalCents - (totalCents % 100);
    const strategy =
      `${formatMoney(priceCents)} é ${formatMoney(roundReais * 100)} menos R$ 0,10. ` +
      `${quantity} × ${formatMoney(roundReais * 100)} = ${formatMoney(roundTotalCents)}. ` +
      `${quantity} × R$ 0,10 = ${formatMoney(takeBackCents)}. ` +
      `${formatMoney(roundTotalCents)} − ${formatMoney(takeBackCents)} = ${formatMoney(totalCents)}.`;
    return {
      prompt: `${good.one} custa ${formatMoney(priceCents)}. Quanto custam ${quantity} ${good.many}?`,
      answer: centsToCanonical(totalCents),
      answerLabel: formatMoney(totalCents),
      distractors: [
        { value: centsToCanonical(splitCents), label: formatMoney(splitCents), errorCode: "separou_reais_e_centavos" },
        { value: centsToCanonical(noCentsCents), label: formatMoney(noCentsCents), errorCode: "ignorou_centavos" },
      ],
      explanations: {
        correct: strategy,
        byError: {
          separou_reais_e_centavos: `Os centavos não ficam separados dos reais: ${quantity} × R$ 0,90 = ${formatMoney(quantity * 90)}. Pense assim: ${strategy}`,
          ignorou_centavos: `Faltaram os centavos. ${strategy}`,
        },
      },
      params: { good: good.many, priceCents, quantity },
    };
  },
});

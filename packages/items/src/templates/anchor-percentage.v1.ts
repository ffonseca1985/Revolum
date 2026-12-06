import { centsToCanonical, formatMoney } from "../number.ts";
import { defineTemplate } from "../template.ts";

const GOODS = ["Uma blusa", "Uma calça", "Um tênis", "Uma panela"] as const;
/** Prices in reais. R$ 100,00 is left out: there 10% off (R$ 90,00) equals "took R$ 10,00 off". */
const PRICES = [20, 30, 40, 50, 60, 70, 80, 90, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200] as const;

/**
 * p §10 q7 · Porcentagem-âncora (N2) · numérica.
 * 10% off a price that is a multiple of R$ 10,00: 10% is dividing by 10.
 */
export const anchorPercentageV1 = defineTemplate({
  code: "porcentagem_ancora",
  version: 1,
  level: "N2",
  itemType: "numeric",
  build(rng) {
    const good = rng.pick(GOODS);
    const priceCents = rng.pick(PRICES) * 100;
    const discountCents = priceCents / 10;
    const payCents = priceCents - discountCents;
    const tenOffCents = priceCents - 1000;
    const steps =
      `10% é dividir por 10: ${formatMoney(priceCents)} ÷ 10 = ${formatMoney(discountCents)} de desconto. ` +
      `${formatMoney(priceCents)} − ${formatMoney(discountCents)} = ${formatMoney(payCents)}.`;
    return {
      prompt: `${good} custa ${formatMoney(priceCents)} e tem 10% de desconto. Quanto você paga?`,
      answer: centsToCanonical(payCents),
      answerLabel: formatMoney(payCents),
      distractors: [
        { value: centsToCanonical(discountCents), label: formatMoney(discountCents), errorCode: "calculou_so_o_desconto" },
        { value: centsToCanonical(tenOffCents), label: formatMoney(tenOffCents), errorCode: "tirou_dez_reais" },
      ],
      explanations: {
        correct: steps,
        byError: {
          calculou_so_o_desconto: `${formatMoney(discountCents)} é só o desconto. Agora tire esse valor do preço: ${formatMoney(priceCents)} − ${formatMoney(discountCents)} = ${formatMoney(payCents)}.`,
          tirou_dez_reais: `10% não é R$ 10,00. ${steps}`,
        },
      },
      params: { good, priceCents },
    };
  },
});

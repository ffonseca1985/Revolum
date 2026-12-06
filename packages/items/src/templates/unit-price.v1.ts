import { formatMoney } from "../number.ts";
import { defineTemplate } from "../template.ts";

const GOODS = ["Arroz", "Açúcar", "Farinha"] as const;

/**
 * p §10 q6 · Preço por unidade (N2) · múltipla escolha.
 * A big pack (2 or 5 kg) against a 1 kg pack. Either one may be cheaper per kilo, so "the bigger pack is always
 * cheaper" (p §7) is diagnosed as well as "the smaller total price is cheaper" (p §10).
 */
export const unitPriceV1 = defineTemplate({
  code: "preco_por_unidade",
  version: 1,
  level: "N2",
  itemType: "choice",
  build(rng) {
    const good = rng.pick(GOODS);
    const kilos = rng.pick([2, 5]);
    const bigPerKiloCents = rng.int(30, 90) * 10;
    const gapCents = rng.int(2, 15) * 10;
    const bigIsCheaper = rng.int(0, 1) === 1;
    const smallCents = bigIsCheaper ? bigPerKiloCents + gapCents : bigPerKiloCents - gapCents;
    const bigTotalCents = kilos * bigPerKiloCents;
    const big = { value: "embalagem_grande", label: `O de ${kilos} kg` };
    const small = { value: "embalagem_pequena", label: "O de 1 kg" };
    const [answer, wrong] = bigIsCheaper ? [big, small] : [small, big];
    const errorCode = bigIsCheaper ? "comparou_preco_total" : "achou_que_maior_sai_mais_barato";
    const division =
      `Divida o preço pelo peso: ${formatMoney(bigTotalCents)} ÷ ${kilos} = ${formatMoney(bigPerKiloCents)} o quilo. ` +
      `O de 1 kg custa ${formatMoney(smallCents)} o quilo.`;
    return {
      prompt:
        `${good}: pacote de ${kilos} kg por ${formatMoney(bigTotalCents)} ou pacote de 1 kg por ${formatMoney(smallCents)}. ` +
        "Qual sai mais barato por quilo?",
      answer: answer.value,
      answerLabel: answer.label,
      distractors: [{ ...wrong, errorCode }],
      options: [big, small],
      explanations: {
        correct: `${division} ${answer.label} sai mais barato por quilo.`,
        byError: bigIsCheaper
          ? { comparou_preco_total: `O pacote de 1 kg tem preço menor, mas leva menos. ${division} O de ${kilos} kg sai mais barato.` }
          : { achou_que_maior_sai_mais_barato: `Pacote maior nem sempre sai mais barato. ${division} O de 1 kg sai mais barato.` },
      },
      params: { good, kilos, bigPerKiloCents, smallCents },
    };
  },
});

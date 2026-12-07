import { estimationDraft } from "../estimation.ts";
import { formatMoney } from "../number.ts";
import { defineTemplate } from "../template.ts";

const NAMES = ["Ana", "Davi", "Rosa", "Paulo"] as const;
const GOODS = ["pacotes", "cadernos", "sabonetes"] as const;

/** Where the decimal comma went in a wrong total: one place right (x10), dropped (x100), one place left (/10). */
const SLIPS = [
  { slip: "comma_one_place_right", times: 10, over: 1 },
  { slip: "comma_dropped", times: 100, over: 1 },
  { slip: "comma_one_place_left", times: 1, over: 10 },
] as const;

/**
 * Parecer p adendo §3 · Estimativa com decimais (N2) · múltipla escolha com razão.
 * n packs of R$ (k − 0,10) and a total someone tells. Half of the seeds tell the exact total; the other half, a total
 * with the comma in the wrong place. Prices end in ",90", so every total, wrong ones included, is whole cents, and the
 * largest is R$ 8.910,00, under the ceiling of child_10_12 (RN-143). Same core as estimativa_inteiros.
 */
export const estimationDecimalsV1 = defineTemplate({
  code: "estimativa_decimais",
  version: 1,
  level: "N2",
  itemType: "choice",
  build(rng) {
    const name = rng.pick(NAMES);
    const goods = rng.pick(GOODS);
    const roundReais = rng.int(2, 9);
    const count = rng.int(3, 9);
    const claimIsRight = rng.int(0, 1) === 1;
    const { slip, times, over } = rng.pick(SLIPS);
    const priceCents = roundReais * 100 - 10;
    const exactCents = count * priceCents;
    const claimCents = claimIsRight ? exactCents : (exactCents * times) / over;
    const price = formatMoney(priceCents);
    const round = formatMoney(roundReais * 100);
    const roundWrong = formatMoney(roundReais * 1000);
    return estimationDraft(
      {
        prompt: `${name} disse que ${count} ${goods} de ${price} dão ${formatMoney(claimCents)}. Faz sentido?`,
        claimIsRight,
        estimate: `${price} é quase ${round}; ${count} × ${round} = ${formatMoney(count * roundReais * 100)}`,
        wrongEstimate: `${price} é quase ${roundWrong}; ${count} × ${roundWrong} = ${formatMoney(count * roundReais * 1000)}`,
        wrongEstimateWhy: `${price} fica perto de ${round}, não de ${roundWrong}.`,
        claim: formatMoney(claimCents),
        exact: formatMoney(exactCents),
        params: { name, goods, priceCents, count, claim: claimCents, exact: exactCents, claimIsRight, slip: claimIsRight ? "none" : slip },
      },
      rng,
    );
  },
});

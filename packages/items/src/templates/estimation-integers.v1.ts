import { estimationDraft } from "../estimation.ts";
import { formatInteger as fmt } from "../number.ts";
import { defineTemplate } from "../template.ts";

const NAMES = ["Lia", "Davi", "Rosa", "Paulo"] as const;

const roundToTen = (n: number) => Math.floor((n + 5) / 10) * 10;

/**
 * Parecer p adendo §3 · Estimativa com inteiros (N1) · múltipla escolha com razão.
 * Someone added two numbers of two digits (a + b at most 98) and tells the result. Half of the seeds tell the exact
 * sum; the other half tell a result off by an order of magnitude: the result of each column written side by side
 * (48 + 31 -> 7 and 09 -> 709) or a zero too many (79 -> 790). Every number stays at most 1.000, the ceiling of
 * child_6_9 (RN-143).
 */
export const estimationIntegersV1 = defineTemplate({
  code: "estimativa_inteiros",
  version: 1,
  level: "N1",
  itemType: "choice",
  build(rng) {
    const name = rng.pick(NAMES);
    const tensA = rng.int(1, 7);
    const tensB = rng.int(1, 8 - tensA);
    const unitsA = rng.int(1, 9);
    const unitsB = rng.int(1, 9);
    const claimIsRight = rng.int(0, 1) === 1;
    const slip = rng.pick(["columns_side_by_side", "extra_zero"] as const);
    const a = tensA * 10 + unitsA;
    const b = tensB * 10 + unitsB;
    const sum = a + b;
    const wrongClaim = slip === "columns_side_by_side" ? (tensA + tensB) * 100 + unitsA + unitsB : sum * 10;
    const claim = claimIsRight ? sum : wrongClaim;
    const roundA = roundToTen(a);
    const roundB = roundToTen(b);
    return estimationDraft(
      {
        prompt: `${name} somou ${a} + ${b} e achou ${fmt(claim)}. Faz sentido?`,
        claimIsRight,
        estimate: `${a} + ${b} fica perto de ${roundA} + ${roundB} = ${roundA + roundB}`,
        wrongEstimate: `${a} + ${b} fica perto de ${roundA * 10} + ${roundB * 10} = ${fmt((roundA + roundB) * 10)}`,
        wrongEstimateWhy: `${a} fica perto de ${roundA}, não de ${roundA * 10}.`,
        claim: fmt(claim),
        exact: String(sum),
        params: { name, a, b, claim, exact: sum, claimIsRight, slip: claimIsRight ? "none" : slip },
      },
      rng,
    );
  },
});

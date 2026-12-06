import { centsToCanonical, formatMoney } from "../number.ts";
import { defineTemplate } from "../template.ts";

const PEOPLE = [
  { name: "Maria", pronoun: "ela" },
  { name: "João", pronoun: "ele" },
  { name: "Lúcia", pronoun: "ela" },
  { name: "Carlos", pronoun: "ele" },
] as const;
const PLACES = ["na feira", "no mercado", "na farmácia"] as const;

/**
 * p §10 q8 · Raciocínio inverso (N1) · numérica.
 * Spent s and was left with l (l > s, both multiples of R$ 5,00, l at most R$ 95,00): how much before?
 * Start from the end (Pólya).
 */
export const workingBackwardsV1 = defineTemplate({
  code: "raciocinio_inverso",
  version: 1,
  level: "N1",
  itemType: "numeric",
  build(rng) {
    const person = rng.pick(PEOPLE);
    const place = rng.pick(PLACES);
    const spentFives = rng.int(2, 12);
    const leftFives = spentFives + rng.int(1, 19 - spentFives);
    const spentCents = spentFives * 500;
    const leftCents = leftFives * 500;
    const beforeCents = spentCents + leftCents;
    const subtractedCents = leftCents - spentCents;
    const sum = `${formatMoney(leftCents)} + ${formatMoney(spentCents)} = ${formatMoney(beforeCents)}`;
    return {
      prompt: `${person.name} gastou ${formatMoney(spentCents)} ${place} e ficou com ${formatMoney(leftCents)}. Quanto ${person.pronoun} tinha antes?`,
      answer: centsToCanonical(beforeCents),
      answerLabel: formatMoney(beforeCents),
      distractors: [
        { value: centsToCanonical(subtractedCents), label: formatMoney(subtractedCents), errorCode: "subtraiu_em_vez_de_somar" },
      ],
      explanations: {
        correct: `Comece pelo fim: junte o que sobrou com o que ${person.pronoun} gastou. ${sum}.`,
        byError: {
          subtraiu_em_vez_de_somar: `Aqui não é para tirar. O dinheiro de antes virou duas partes: o que ${person.pronoun} gastou e o que sobrou. Junte as duas: ${sum}.`,
        },
      },
      params: { name: person.name, place, spentCents, leftCents },
    };
  },
});

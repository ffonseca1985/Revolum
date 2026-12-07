import { defineTemplate, type Distractor } from "../template.ts";

const THINGS = ["balas", "figurinhas", "maçãs"] as const;
const PEOPLE = ["crianças", "pessoas"] as const;

const leftover = (r: number) => (r === 0 ? "não sobra nada" : r === 1 ? "sobra 1" : `sobram ${r}`);
const share = (each: number, r: number) => ({ value: `cada_${each}_sobra_${r}`, label: `${each} para cada uma, e ${leftover(r)}` });

/**
 * Parecer p adendo §2 · Divisão como repartir, com sobra (N1) · múltipla escolha.
 * Up to 50 things shared among 2 to 5 people; each gets at least 2. The leftover is drawn from 0 to the divisor
 * minus 1, so most items have one and some have none. Wrong shares come from named rules: forgot the leftover; stopped
 * one round early (the leftover could still go round); took the number of people as each one's share.
 */
export const equalSharingV1 = defineTemplate({
  code: "repartir_igual",
  version: 1,
  level: "N1",
  itemType: "choice",
  build(rng) {
    const thing = rng.pick(THINGS);
    const people = rng.pick(PEOPLE);
    const divisor = rng.int(2, 5);
    const r = rng.int(0, divisor - 1);
    const each = rng.int(2, Math.floor((50 - r) / divisor));
    const total = each * divisor + r;
    const given = each * divisor;
    const answer = share(each, r);
    const why = `${divisor} × ${each} = ${given}. ${total} − ${given} = ${r}. Cada uma ganha ${each}, e ${leftover(r)}.`;
    const distractors: Distractor[] = [];
    const byError: Record<string, string> = {};
    if (r > 0) {
      distractors.push({ ...share(each, 0), errorCode: "ignorou_sobra" });
      byError.ignorou_sobra = `Faltou a sobra. ${why}`;
    }
    distractors.push({ ...share(each - 1, r + divisor), errorCode: "sobrou_demais" });
    byError.sobrou_demais = `Com ${r + divisor} sobrando, ainda dá mais 1 para cada uma. ${why}`;
    if (divisor !== each) {
      distractors.push({ ...share(divisor, r), errorCode: "dividiu_ao_contrario" });
      byError.dividiu_ao_contrario = `${divisor} é o número de ${people}, não o que cada uma ganha. ${why}`;
    }
    return {
      prompt: `Há ${total} ${thing} para repartir igualmente entre ${divisor} ${people}. Quantas ${thing} cada uma ganha, e quantas sobram?`,
      answer: answer.value,
      answerLabel: answer.label,
      distractors,
      options: rng.shuffle([answer, ...distractors]).map(({ value, label }) => ({ value, label })),
      explanations: { correct: why, byError },
      params: { thing, people, total, divisor },
    };
  },
});

import { defineTemplate, type Distractor } from "../template.ts";

const THINGS = ["lápis", "pães", "livros"] as const;

/**
 * Parecer p adendo §2 · Dobro e metade (N1) · numérica.
 * Whole numbers only, neutral context. Half of an even number from 12 to 98, split into tens and units; or double of a
 * number from 15 to 49 whose units carry. The largest number is 98, under the ceiling of child_6_9 (RN-143).
 */
export const doubleAndHalfV1 = defineTemplate({
  code: "dobro_metade",
  version: 1,
  level: "N1",
  itemType: "numeric",
  build(rng) {
    const thing = rng.pick(THINGS);
    const mode = rng.pick(["half", "double"] as const);
    if (mode === "half") {
      const tens = rng.int(1, 9);
      const units = rng.pick(tens === 1 ? [2, 4, 6, 8] : [0, 2, 4, 6, 8]);
      const n = tens * 10 + units;
      const half = n / 2;
      const strategy =
        units === 0
          ? `Metade de ${n} é ${half}, porque ${half} + ${half} = ${n}.`
          : `Separe ${n} em ${tens * 10} + ${units}. Metade de ${tens * 10} é ${tens * 5}. Metade de ${units} é ${units / 2}. ${tens * 5} + ${units / 2} = ${half}.`;
      // Odd tens: halving each digit drops the ten left over (34 -> 1 and 2 -> 12).
      const digitByDigit = Math.floor(tens / 2) * 10 + units / 2;
      const distractors: Distractor[] = [{ value: String(2 * n), label: String(2 * n), errorCode: "dobrou_em_vez_de_dividir" }];
      if (tens % 2 === 1) distractors.push({ value: String(digitByDigit), label: String(digitByDigit), errorCode: "dividiu_cada_algarismo" });
      return {
        prompt: `Quanto é a metade de ${n} ${thing}?`,
        answer: String(half),
        answerLabel: String(half),
        distractors,
        explanations: {
          correct: strategy,
          byError: {
            dobrou_em_vez_de_dividir: `Você fez o dobro. Metade é dividir em duas partes iguais. ${strategy}`,
            ...(tens % 2 === 1
              ? { dividiu_cada_algarismo: `Metade de ${tens * 10} é ${tens * 5}, não ${Math.floor(tens / 2) * 10}. ${strategy}` }
              : {}),
          },
        },
        params: { thing, mode, n },
      };
    }
    const tens = rng.int(1, 4);
    const units = rng.int(5, 9);
    const n = tens * 10 + units;
    const double = 2 * n;
    const strategy = `Dobre as partes: ${tens * 10} + ${tens * 10} = ${tens * 20} e ${units} + ${units} = ${2 * units}. ${tens * 20} + ${2 * units} = ${double}.`;
    const forgotCarry = double - 10;
    const distractors: Distractor[] = [{ value: String(forgotCarry), label: String(forgotCarry), errorCode: "esqueceu_o_vai_um" }];
    if (n % 2 === 0) distractors.push({ value: String(n / 2), label: String(n / 2), errorCode: "dividiu_em_vez_de_dobrar" });
    return {
      prompt: `Quanto é o dobro de ${n} ${thing}?`,
      answer: String(double),
      answerLabel: String(double),
      distractors,
      explanations: {
        correct: strategy,
        byError: {
          esqueceu_o_vai_um: `Faltou o "vai 1": ${units} + ${units} = ${2 * units}, e o 1 vai para as dezenas. ${strategy}`,
          ...(n % 2 === 0 ? { dividiu_em_vez_de_dobrar: `Você fez a metade. Dobro é juntar duas vezes o mesmo número. ${strategy}` } : {}),
        },
      },
      params: { thing, mode, n },
    };
  },
});

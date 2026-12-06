import { formatMoney } from "../number.ts";
import { defineTemplate } from "../template.ts";

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/**
 * p §10 q1 · Valor posicional (N0) · múltipla escolha.
 * Two amounts with the same digits: d mil + x dezenas against d mil + x centenas. The second is always larger.
 */
export const placeValueV1 = defineTemplate({
  code: "valor_posicional",
  version: 1,
  level: "N0",
  itemType: "choice",
  build(rng) {
    const thousands = rng.int(1, 9);
    const digit = rng.int(1, 9);
    const largerFirst = rng.int(0, 1) === 1;
    const smaller = thousands * 1000 + digit * 10;
    const larger = thousands * 1000 + digit * 100;
    const largerLabel = formatMoney(larger * 100);
    const smallerLabel = formatMoney(smaller * 100);
    const answer = { value: String(larger), label: largerLabel };
    const distractor = { value: String(smaller), label: smallerLabel, errorCode: "leu_digito_a_digito" };
    const [first, second] = largerFirst ? [answer, distractor] : [distractor, answer];
    const why =
      `${largerLabel} tem ${thousands} mil e ${count(digit, "centena", "centenas")}. ` +
      `${smallerLabel} tem ${thousands} mil e só ${count(digit, "dezena", "dezenas")}.`;
    return {
      prompt: `Qual valor é maior: ${first.label} ou ${second.label}?`,
      answer: answer.value,
      answerLabel: answer.label,
      distractors: [distractor],
      options: [first, second].map(({ value, label }) => ({ value, label })),
      explanations: {
        correct: `${largerLabel} é maior. ${why}`,
        byError: {
          leu_digito_a_digito: `Olhe a posição de cada algarismo, não só o fim do número. ${why}`,
        },
      },
      params: { thousands, digit, largerFirst },
    };
  },
});

import { formatMoney } from "../number.ts";
import type { Rng } from "../random.ts";
import { defineTemplate } from "../template.ts";

const PEOPLE = [
  { name: "João", pronoun: "ele" },
  { name: "Ana", pronoun: "ela" },
  { name: "Rosa", pronoun: "ela" },
  { name: "Paulo", pronoun: "ele" },
] as const;

interface Scene {
  readonly prompt: string;
  readonly contrary: string;
  readonly ruleSays: string;
  readonly otherReason: string;
  readonly unknown: string;
  readonly params: Readonly<Record<string, string | number>>;
}

/** Contexts of "if P then Q; Q happened; is P certain?" Each one keeps the same logical form. */
const SCENES: readonly ((rng: Rng) => Scene)[] = [
  (rng) => {
    const person = rng.pick(PEOPLE);
    const day = rng.pick([5, 10, 15, 20]);
    return {
      prompt:
        `Regra: "Todo boleto pago até o dia ${day} não tem multa." O boleto de ${person.name} não teve multa. ` +
        `Podemos ter certeza de que ${person.pronoun} pagou até o dia ${day}?`,
      contrary: `Não, ${person.pronoun} pagou atrasado`,
      ruleSays: `A regra diz o que acontece com quem paga até o dia ${day}. Ela não diz que esse é o único jeito de não ter multa.`,
      otherReason: "Pode haver outro motivo, como um acordo com a empresa.",
      unknown: "A regra não diz nada sobre quem paga atrasado. Só sabemos que não houve multa.",
      params: { scene: "boleto", name: person.name, day },
    };
  },
  (rng) => {
    const person = rng.pick(PEOPLE);
    const limit = formatMoney(rng.pick([100, 150, 200]) * 100);
    return {
      prompt:
        `Regra: "Toda compra acima de ${limit} tem frete grátis." A compra de ${person.name} teve frete grátis. ` +
        `Podemos ter certeza de que a compra passou de ${limit}?`,
      contrary: "Não, a compra foi menor",
      ruleSays: `A regra diz o que acontece com compras acima de ${limit}. Ela não diz que esse é o único jeito de ter frete grátis.`,
      otherReason: "Pode haver outro motivo, como um cupom.",
      unknown: "A regra não diz nada sobre compras menores. Só sabemos que o frete foi grátis.",
      params: { scene: "frete", name: person.name, limit },
    };
  },
];

/**
 * p §10 q9 · Lógica condicional (N4) · múltipla escolha.
 * "If P then Q" and Q happened: P is not certain. Choosing "Sim" affirms the consequent (the converse error);
 * choosing "not P" concludes too much.
 */
export const conditionalConverseV1 = defineTemplate({
  code: "condicional_reciproca",
  version: 1,
  level: "N4",
  itemType: "choice",
  build(rng) {
    const scene = rng.pick(SCENES)(rng);
    const answer = { value: "nao_outro_motivo", label: "Não, pode haver outro motivo" };
    const distractors = [
      { value: "sim", label: "Sim", errorCode: "afirmou_o_consequente" },
      { value: "nao_contrario", label: scene.contrary, errorCode: "concluiu_demais" },
    ];
    return {
      prompt: scene.prompt,
      answer: answer.value,
      answerLabel: answer.label,
      distractors,
      options: rng.shuffle([answer, ...distractors]).map(({ value, label }) => ({ value, label })),
      explanations: {
        correct: `${scene.ruleSays} ${scene.otherReason}`,
        byError: {
          afirmou_o_consequente: `A regra vale num sentido só. ${scene.ruleSays} ${scene.otherReason}`,
          concluiu_demais: `Não dá para saber isso. ${scene.unknown}`,
        },
      },
      params: scene.params,
    };
  },
});

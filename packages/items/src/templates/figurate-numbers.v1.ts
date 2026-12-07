import { defineTemplate } from "../template.ts";

const SHAPES = ["square", "triangle"] as const;
type Shape = (typeof SHAPES)[number];

const pebbles = (shape: Shape, side: number) => (shape === "square" ? side * side : (side * (side + 1)) / 2);

/**
 * Parecer p adendo §2 · Números figurados (N1) · numérica.
 * Pebbles in a square or a triangle. The prompt shows figures 1 to k and asks for figure k + 1 or k + 2, side 3 to 6
 * (at most 36 pebbles). The rule is in the text, never guessed (p §1 item 4). Squares start at side 3 and triangles at
 * side 4, so the three named errors never give the same number. The params carry shape and side: the player can draw
 * the pebbles from them.
 */
export const figurateNumbersV1 = defineTemplate({
  code: "numeros_figurados",
  version: 1,
  level: "N1",
  itemType: "numeric",
  build(rng) {
    const shape = rng.pick(SHAPES);
    const step = rng.int(1, 2);
    const side = rng.int(Math.max(shape === "square" ? 3 : 4, 2 + step), 6);
    const shown = side - step;
    const total = pebbles(shape, side);
    const before = pebbles(shape, side - 1);
    const sequence = Array.from({ length: shown }, (_, i) => pebbles(shape, i + 1)).join(", ");
    const rows = Array.from({ length: side }, (_, i) => i + 1).join(" + ");
    const count =
      shape === "square"
        ? `A figura ${side} tem ${side} pedrinhas em cada lado: ${side} × ${side} = ${total}.`
        : `A figura ${side} tem ${side} fileiras: ${rows} = ${total}.`;
    const rule =
      shape === "square"
        ? `Figuras de pedrinhas em quadrado: ${sequence}. Cada figura tem uma pedrinha a mais em cada lado.`
        : `Figuras de pedrinhas em triângulo: ${sequence}. Cada figura ganha uma fileira nova, com uma pedrinha a mais.`;
    const distractors = [
      { value: String(side), label: String(side), errorCode: "contou_so_o_lado" },
      ...(shape === "square" ? [{ value: String(2 * side), label: String(2 * side), errorCode: "somou_em_vez_de_multiplicar" }] : []),
      { value: String(before), label: String(before), errorCode: "parou_uma_figura_antes" },
    ];
    return {
      prompt: `${rule} Quantas pedrinhas tem a figura ${side}?`,
      answer: String(total),
      answerLabel: String(total),
      distractors,
      explanations: {
        correct: count,
        byError: {
          contou_so_o_lado: `${side} é só ${shape === "square" ? "um lado" : "a última fileira"}. Conte todas. ${count}`,
          ...(shape === "square" ? { somou_em_vez_de_multiplicar: `${side} + ${side} conta só dois lados. ${count}` } : {}),
          parou_uma_figura_antes: `${before} é a figura ${side - 1}. Falta mais uma. ${count}`,
        },
      },
      params: { shape, side, shownFigures: shown },
    };
  },
});

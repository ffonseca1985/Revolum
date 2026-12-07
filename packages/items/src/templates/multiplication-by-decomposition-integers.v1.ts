import { defineTemplate } from "../template.ts";

const GOODS = [
  { one: "Um pacote", many: "pacotes", eachOf: "cada um dos", thing: "figurinhas", how: "Quantas" },
  { one: "Uma caixa", many: "caixas", eachOf: "cada uma das", thing: "lápis", how: "Quantos" },
  { one: "Uma cartela", many: "cartelas", eachOf: "cada uma das", thing: "adesivos", how: "Quantos" },
] as const;

/**
 * Parecer p §5 and adendo §2 · Multiplicação por decomposição, só inteiros (N1) · numérica.
 * n × (10k − 1) = n × 10k minus n (6 × 49 = 300 − 6 = 294), with n from 3 to 9 and 19 to 99 things in each pack.
 * The N1 form of the strategy of mult_decomposicao@2 (same Competência); whole numbers only, so RN-33 holds as is.
 */
export const multiplicationByDecompositionIntegersV1 = defineTemplate({
  code: "mult_decomposicao_inteiros",
  version: 1,
  level: "N1",
  itemType: "numeric",
  build(rng) {
    const good = rng.pick(GOODS);
    const round = rng.int(2, 10) * 10;
    const count = rng.int(3, 9);
    const each = round - 1;
    const total = count * each;
    const roundTotal = count * round;
    const strategy = `${each} é ${round} menos 1. ${count} × ${round} = ${roundTotal}. ${count} × 1 = ${count}. ${roundTotal} − ${count} = ${total}.`;
    return {
      prompt: `${good.one} tem ${each} ${good.thing}. ${good.how} ${good.thing} há em ${count} ${good.many}?`,
      answer: String(total),
      answerLabel: String(total),
      distractors: [
        { value: String(roundTotal), label: String(roundTotal), errorCode: "esqueceu_de_tirar" },
        { value: String(roundTotal - 1), label: String(roundTotal - 1), errorCode: "tirou_so_um" },
      ],
      explanations: {
        correct: strategy,
        byError: {
          esqueceu_de_tirar: `Faltou tirar o que você contou a mais: 1 em ${good.eachOf} ${count} ${good.many}. ${strategy}`,
          tirou_so_um: `Você contou 1 a mais em ${good.eachOf} ${count} ${good.many}, então tire ${count}, não 1. ${strategy}`,
        },
      },
      params: { good: good.many, each, count },
    };
  },
});

import { describe, expect, it } from "vitest";
import { getTemplate } from "./registry.ts";

/**
 * "Pronto quando" of E3: the 9 templates reproduce the examples of parecer p §10 with fixed seeds. Each seed is the
 * smallest one that yields the example. Differences from the parecer's text: money is written with 2 decimals
 * (RN-33: "R$ 90,00", not "R$ 90"), and the rule of q5 is split into short sentences.
 */
const EXAMPLES = [
  {
    code: "valor_posicional",
    seed: 144,
    prompt: "Qual valor é maior: R$ 1.050,00 ou R$ 1.500,00?",
    answer: "R$ 1.500,00",
    distractors: { leu_digito_a_digito: "R$ 1.050,00" },
    options: ["R$ 1.050,00", "R$ 1.500,00"],
  },
  {
    code: "troco_completar",
    seed: 13,
    prompt: "Você comprou R$ 13,50 e pagou com uma nota de R$ 20,00. Qual é o troco?",
    answer: "R$ 6,50",
    distractors: { errou_o_empresta_um: "R$ 7,50", ignorou_centavos: "R$ 6,00" },
  },
  {
    code: "adicao_compensacao",
    seed: 714,
    prompt: "Quanto é 48 + 29?",
    answer: "77",
    distractors: { esqueceu_o_vai_um: "67" },
  },
  {
    // Version 2 (N2, J1): the Day 1 Item. Version 1 (N1, retired) generates the same instances.
    code: "mult_decomposicao",
    version: 2,
    seed: 217,
    prompt: "Um pacote de café custa R$ 4,90. Quanto custam 6 pacotes?",
    answer: "R$ 29,40",
    distractors: { separou_reais_e_centavos: "R$ 24,54", ignorou_centavos: "R$ 29,00" },
  },
  {
    code: "padrao_regra_dada",
    seed: 681,
    prompt:
      "Ana guarda R$ 15,00 toda semana. Depois de 1 semana, tem R$ 15,00. Depois de 2 semanas, tem R$ 30,00. Quanto terá depois de 6 semanas?",
    answer: "R$ 90,00",
    distractors: { contou_uma_semana_a_menos: "R$ 75,00", contou_uma_semana_a_mais: "R$ 105,00" },
  },
  {
    code: "raciocinio_inverso",
    seed: 1581,
    prompt: "Maria gastou R$ 35,00 na feira e ficou com R$ 65,00. Quanto ela tinha antes?",
    answer: "R$ 100,00",
    distractors: { subtraiu_em_vez_de_somar: "R$ 30,00" },
  },
  {
    code: "condicional_reciproca",
    seed: 140,
    prompt:
      'Regra: "Todo boleto pago até o dia 10 não tem multa." O boleto de João não teve multa. Podemos ter certeza de que ele pagou até o dia 10?',
    answer: "Não, pode haver outro motivo",
    distractors: { afirmou_o_consequente: "Sim", concluiu_demais: "Não, ele pagou atrasado" },
    options: ["Sim", "Não, pode haver outro motivo", "Não, ele pagou atrasado"],
  },
  {
    code: "preco_por_unidade",
    seed: 5544,
    prompt: "Arroz: pacote de 5 kg por R$ 27,50 ou pacote de 1 kg por R$ 6,20. Qual sai mais barato por quilo?",
    answer: "O de 5 kg",
    distractors: { comparou_preco_total: "O de 1 kg" },
    options: ["O de 5 kg", "O de 1 kg"],
  },
  {
    code: "porcentagem_ancora",
    seed: 65,
    prompt: "Uma blusa custa R$ 80,00 e tem 10% de desconto. Quanto você paga?",
    answer: "R$ 72,00",
    distractors: { calculou_so_o_desconto: "R$ 8,00", tirou_dez_reais: "R$ 70,00" },
  },
] as const;

describe("examples of parecer p §10", () => {
  it("covers the 9 templates of the slice", () => {
    expect(EXAMPLES.map((e) => e.code)).toHaveLength(9);
  });

  it.each(EXAMPLES)("$code with seed $seed", (example) => {
    const template = getTemplate(example.code, "version" in example ? example.version : 1);
    expect(template).toBeDefined();
    const item = template!.generate(example.seed);
    expect(item.prompt).toBe(example.prompt);
    expect(item.answerLabel).toBe(example.answer);
    expect(Object.fromEntries(item.distractors.map((d) => [d.errorCode, d.label]))).toEqual(example.distractors);
    if ("options" in example) expect(item.options.map((o) => o.label)).toEqual(example.options);
  });

  it("shows the strategy of the parecer in the feedback", () => {
    expect(getTemplate("troco_completar", 1)!.generate(13).explanations.correct).toBe(
      "Complete o valor. De R$ 13,50 até R$ 14,00 faltam R$ 0,50. De R$ 14,00 até R$ 20,00 faltam R$ 6,00. Troco: R$ 6,50.",
    );
    expect(getTemplate("adicao_compensacao", 1)!.generate(714).explanations.correct).toBe(
      "Arredonde 29 para 30: 48 + 30 = 78. Você somou 1 a mais, então tire 1: 77.",
    );
    expect(getTemplate("mult_decomposicao", 2)!.generate(217).explanations.correct).toBe(
      "R$ 4,90 é R$ 5,00 menos R$ 0,10. 6 × R$ 5,00 = R$ 30,00. 6 × R$ 0,10 = R$ 0,60. R$ 30,00 − R$ 0,60 = R$ 29,40.",
    );
    expect(getTemplate("porcentagem_ancora", 1)!.generate(65).explanations.correct).toBe(
      "10% é dividir por 10: R$ 80,00 ÷ 10 = R$ 8,00 de desconto. R$ 80,00 − R$ 8,00 = R$ 72,00.",
    );
  });
});

describe("mult_decomposicao@2 (J1, RN-33)", () => {
  it("reproduces p §10 q4 at N2: 6 × R$ 4,90 = R$ 29,40, with the same instances as the retired v1", () => {
    const v2 = getTemplate("mult_decomposicao", 2)!;
    const item = v2.generate(217);
    expect(v2.level).toBe("N2");
    expect(item.level).toBe("N2");
    expect(item.templateVersion).toBe(2);
    expect(item.prompt).toBe("Um pacote de café custa R$ 4,90. Quanto custam 6 pacotes?");
    expect(item.answer).toBe("29.4");
    expect(item.answerLabel).toBe("R$ 29,40");
    const v1Item = getTemplate("mult_decomposicao", 1)!.generate(217);
    expect({ ...item, templateVersion: 1, level: "N1" }).toEqual(v1Item);
  });
});

/**
 * J11: the new templates reproduce the examples of parecer p adendo (§2, §3) and of parecer p (§4.3, §5) with fixed
 * seeds, each the smallest seed that yields the example. Money is written with 2 decimals (RN-33).
 */
describe("examples of parecer p adendo (J11)", () => {
  it("estimativa_inteiros: 48 + 31 told as 709 does not make sense; told as 79, it does", () => {
    const template = getTemplate("estimativa_inteiros", 1)!;
    const wrong = template.generate(8680);
    expect(wrong.prompt).toBe("Lia somou 48 + 31 e achou 709. Faz sentido?");
    expect(wrong.answerLabel).toBe("Não: 48 + 31 fica perto de 50 + 30 = 80");
    expect(Object.fromEntries(wrong.distractors.map((d) => [d.errorCode, d.label]))).toEqual({
      aceitou_sem_conferir: "Sim: 48 + 31 fica perto de 50 + 30 = 80",
      razao_errada: "Não: 48 + 31 fica perto de 500 + 300 = 800",
    });
    expect(wrong.explanations.correct).toBe("Não faz sentido. 48 + 31 fica perto de 50 + 30 = 80. 709 está muito longe disso. A conta certa dá 79.");

    const right = template.generate(23260);
    expect(right.prompt).toBe("Lia somou 48 + 31 e achou 79. Faz sentido?");
    expect(right.answerLabel).toBe("Sim: 48 + 31 fica perto de 50 + 30 = 80");
    expect(Object.fromEntries(right.distractors.map((d) => [d.errorCode, d.label]))).toEqual({
      recusou_conta_certa: "Não: 48 + 31 fica perto de 50 + 30 = 80",
      razao_errada: "Não: 48 + 31 fica perto de 500 + 300 = 800",
    });
    expect(right.explanations.correct).toBe("Faz sentido. 48 + 31 fica perto de 50 + 30 = 80. 79 está perto disso.");
  });
});

describe("numeros_figurados (p §4.3 and adendo §2)", () => {
  it("squares 1, 4, 9, 16: the figure 6 has 36 pebbles", () => {
    const item = getTemplate("numeros_figurados", 1)!.generate(28);
    expect(item.prompt).toBe(
      "Figuras de pedrinhas em quadrado: 1, 4, 9, 16. Cada figura tem uma pedrinha a mais em cada lado. Quantas pedrinhas tem a figura 6?",
    );
    expect(item.answerLabel).toBe("36");
    expect(Object.fromEntries(item.distractors.map((d) => [d.errorCode, d.label]))).toEqual({
      contou_so_o_lado: "6",
      somou_em_vez_de_multiplicar: "12",
      parou_uma_figura_antes: "25",
    });
    expect(item.explanations.correct).toBe("A figura 6 tem 6 pedrinhas em cada lado: 6 × 6 = 36.");
    expect(item.params).toEqual({ shape: "square", side: 6, shownFigures: 4 });
  });

  it("triangles 1, 3, 6: the figure 4 has 10 pebbles", () => {
    const item = getTemplate("numeros_figurados", 1)!.generate(2);
    expect(item.prompt).toBe(
      "Figuras de pedrinhas em triângulo: 1, 3, 6. Cada figura ganha uma fileira nova, com uma pedrinha a mais. Quantas pedrinhas tem a figura 4?",
    );
    expect(item.answerLabel).toBe("10");
    expect(Object.fromEntries(item.distractors.map((d) => [d.errorCode, d.label]))).toEqual({ contou_so_o_lado: "4", parou_uma_figura_antes: "6" });
    expect(item.explanations.correct).toBe("A figura 4 tem 4 fileiras: 1 + 2 + 3 + 4 = 10.");
  });
});

describe("dobro_metade (p §4.3 and adendo §2)", () => {
  it("half of 14 is 7, with the strategy of splitting tens and units", () => {
    const item = getTemplate("dobro_metade", 1)!.generate(600);
    expect(item.prompt).toBe("Quanto é a metade de 14 lápis?");
    expect(item.answerLabel).toBe("7");
    expect(Object.fromEntries(item.distractors.map((d) => [d.errorCode, d.label]))).toEqual({ dobrou_em_vez_de_dividir: "28", dividiu_cada_algarismo: "2" });
    expect(item.explanations.correct).toBe("Separe 14 em 10 + 4. Metade de 10 é 5. Metade de 4 é 2. 5 + 2 = 7.");
  });

  it("double of 38 is 76, with the carry named", () => {
    const item = getTemplate("dobro_metade", 1)!.generate(25);
    expect(item.prompt).toBe("Quanto é o dobro de 38 pães?");
    expect(item.answerLabel).toBe("76");
    expect(Object.fromEntries(item.distractors.map((d) => [d.errorCode, d.label]))).toEqual({ esqueceu_o_vai_um: "66", dividiu_em_vez_de_dobrar: "19" });
    expect(item.explanations.correct).toBe("Dobre as partes: 30 + 30 = 60 e 8 + 8 = 16. 60 + 16 = 76.");
  });
});

describe("repartir_igual (p §4.3 and adendo §2)", () => {
  const template = getTemplate("repartir_igual", 1)!;

  it("17 balas for 3 crianças: 5 for each, and 2 left over", () => {
    const item = template.generate(1790);
    expect(item.prompt).toBe("Há 17 balas para repartir igualmente entre 3 crianças. Quantas balas cada uma ganha, e quantas sobram?");
    expect(item.answerLabel).toBe("5 para cada uma, e sobram 2");
    expect(Object.fromEntries(item.distractors.map((d) => [d.errorCode, d.label]))).toEqual({
      ignorou_sobra: "5 para cada uma, e não sobra nada",
      sobrou_demais: "4 para cada uma, e sobram 5",
      dividiu_ao_contrario: "3 para cada uma, e sobram 2",
    });
    expect(item.explanations.correct).toBe("3 × 5 = 15. 17 − 15 = 2. Cada uma ganha 5, e sobram 2.");
  });

  it("keeps the divisor from 2 to 5 and the total up to 50; most items have a leftover, some have none", () => {
    const items = Array.from({ length: 2000 }, (_, seed) => template.generate(seed));
    for (const { params } of items) {
      expect(Number(params.divisor)).toBeGreaterThanOrEqual(2);
      expect(Number(params.divisor)).toBeLessThanOrEqual(5);
      expect(Number(params.total)).toBeLessThanOrEqual(50);
    }
    const none = items.filter((item) => item.answer.endsWith("_sobra_0")).length;
    expect(none).toBeGreaterThan(0);
    expect(none).toBeLessThan(items.length / 2);
    // Without a leftover there is nothing to ignore.
    for (const item of items.filter((i) => i.answer.endsWith("_sobra_0"))) {
      expect(item.distractors.map((d) => d.errorCode)).not.toContain("ignorou_sobra");
    }
  });
});

describe("mult_decomposicao_inteiros (p §5 and adendo §2)", () => {
  const template = getTemplate("mult_decomposicao_inteiros", 1)!;

  it("6 × 49 figurinhas = 300 − 6 = 294", () => {
    const item = template.generate(211);
    expect(template.level).toBe("N1");
    expect(item.prompt).toBe("Um pacote tem 49 figurinhas. Quantas figurinhas há em 6 pacotes?");
    expect(item.answerLabel).toBe("294");
    expect(Object.fromEntries(item.distractors.map((d) => [d.errorCode, d.label]))).toEqual({ esqueceu_de_tirar: "300", tirou_so_um: "299" });
    expect(item.explanations.correct).toBe("49 é 50 menos 1. 6 × 50 = 300. 6 × 1 = 6. 300 − 6 = 294.");
  });

  it("4 × 19 lápis = 80 − 4 = 76", () => {
    const item = template.generate(487);
    expect(item.prompt).toBe("Uma caixa tem 19 lápis. Quantos lápis há em 4 caixas?");
    expect(item.answerLabel).toBe("76");
    expect(item.explanations.byError.tirou_so_um).toBe(
      "Você contou 1 a mais em cada uma das 4 caixas, então tire 4, não 1. 19 é 20 menos 1. 4 × 20 = 80. 4 × 1 = 4. 80 − 4 = 76.",
    );
  });
});

describe("estimativa_decimais (p adendo §3)", () => {
  const template = getTemplate("estimativa_decimais", 1)!;

  it("6 pacotes de R$ 4,90 told as R$ 294,00 does not make sense; told as R$ 29,40, it does", () => {
    const wrong = template.generate(7215);
    expect(template.level).toBe("N2");
    expect(wrong.prompt).toBe("Ana disse que 6 pacotes de R$ 4,90 dão R$ 294,00. Faz sentido?");
    expect(wrong.answerLabel).toBe("Não: R$ 4,90 é quase R$ 5,00; 6 × R$ 5,00 = R$ 30,00");
    expect(Object.fromEntries(wrong.distractors.map((d) => [d.errorCode, d.label]))).toEqual({
      aceitou_sem_conferir: "Sim: R$ 4,90 é quase R$ 5,00; 6 × R$ 5,00 = R$ 30,00",
      razao_errada: "Não: R$ 4,90 é quase R$ 50,00; 6 × R$ 50,00 = R$ 300,00",
    });
    expect(wrong.params.slip).toBe("comma_one_place_right");

    const right = template.generate(659);
    expect(right.prompt).toBe("Ana disse que 6 pacotes de R$ 4,90 dão R$ 29,40. Faz sentido?");
    expect(right.answerLabel).toBe("Sim: R$ 4,90 é quase R$ 5,00; 6 × R$ 5,00 = R$ 30,00");
    expect(right.distractors.map((d) => d.errorCode)).toEqual(["recusou_conta_certa", "razao_errada"]);
  });

  it("moves the comma in each of the three ways", () => {
    const slips = new Set(Array.from({ length: 300 }, (_, seed) => template.generate(seed).params.slip));
    expect([...slips].sort()).toEqual(["comma_dropped", "comma_one_place_left", "comma_one_place_right", "none"]);
  });
});

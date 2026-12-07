import { describe, expect, it } from "vitest";
import { getTemplate, gradeResponse, isRetired, listTemplates, templateAudience, templateKey } from "./registry.ts";
import { INVALID_RESPONSE, UNCLASSIFIED_ERROR, defineTemplate } from "./template.ts";

const SLICE = [
  ["valor_posicional", "N0", "choice"],
  ["troco_completar", "N0", "numeric"],
  ["adicao_compensacao", "N1", "numeric"],
  ["mult_decomposicao", "N1", "numeric"], // retired: see mult_decomposicao@2
  ["padrao_regra_dada", "N1", "numeric"],
  ["raciocinio_inverso", "N1", "numeric"],
  ["condicional_reciproca", "N4", "choice"],
  ["preco_por_unidade", "N2", "choice"],
  ["porcentagem_ancora", "N2", "numeric"],
] as const;

const ALL_BANDS = ["child_6_9", "child_10_12", "teen_13_17", "adult"];
const FROM_10 = ["child_10_12", "teen_13_17", "adult"];
const FROM_13 = ["teen_13_17", "adult"];
/** Parecer p adendo-2 §1.3: audience of the versions published before J11. */
const SLICE_AUDIENCE: Record<string, readonly string[]> = {
  "valor_posicional@1": FROM_10,
  "troco_completar@1": FROM_10,
  "adicao_compensacao@1": ALL_BANDS,
  "mult_decomposicao@1": [],
  "mult_decomposicao@2": FROM_10,
  "padrao_regra_dada@1": ALL_BANDS,
  "raciocinio_inverso@1": ALL_BANDS,
  "condicional_reciproca@1": FROM_13,
  "preco_por_unidade@1": FROM_10,
  "porcentagem_ancora@1": FROM_10,
};
/** Parecer p adendo §4.4 authoring order, with level, item type and audience (spec 3.1 §7.3). */
const J11 = [
  ["estimativa_inteiros", "N1", "choice", ALL_BANDS],
  ["numeros_figurados", "N1", "numeric", ALL_BANDS],
  ["dobro_metade", "N1", "numeric", ALL_BANDS],
  ["repartir_igual", "N1", "choice", ALL_BANDS],
  ["mult_decomposicao_inteiros", "N1", "numeric", FROM_10],
  ["estimativa_decimais", "N2", "choice", FROM_10],
] as const;

describe("template registry (RN-34a)", () => {
  it("holds the 9 templates of the slice (§9.2), version 1, then mult_decomposicao@2 at N2 (J1), then J11 in authoring order", () => {
    const keyed = listTemplates().map((t) => [templateKey(t.code, t.version), t.level, t.itemType]);
    expect(keyed).toEqual([
      ...SLICE.map(([code, level, itemType]) => [templateKey(code, 1), level, itemType]),
      ["mult_decomposicao@2", "N2", "numeric"],
      ...J11.map(([code, level, itemType]) => [templateKey(code, 1), level, itemType]),
    ]);
  });

  it("declares the audience of each J11 template as in spec 3.1 §7.3 (RN-137)", () => {
    for (const [code, , , audience] of J11) expect(templateAudience(code, 1)).toEqual(audience);
    expect(templateAudience("estimativa_inteiros", 2)).toBeUndefined();
  });

  it("declares the audience of each version published before J11 as in parecer p adendo-2 §1.3 (RN-137)", () => {
    for (const [key, audience] of Object.entries(SLICE_AUDIENCE)) {
      const [code = "", version = ""] = key.split("@");
      expect(templateAudience(code, Number(version)), key).toEqual(audience);
    }
  });

  it("every registered version declares an audience; a retired one declares none", () => {
    for (const t of listTemplates()) {
      const audience = templateAudience(t.code, t.version);
      expect(audience, templateKey(t.code, t.version)).toBeDefined();
      if (isRetired(t.code, t.version)) expect(audience).toEqual([]);
    }
  });

  it("keeps a retired version loadable (RNF-16) and marks only mult_decomposicao@1 as retired", () => {
    expect(getTemplate("mult_decomposicao", 1)?.level).toBe("N1");
    expect(isRetired("mult_decomposicao", 1)).toBe(true);
    expect(gradeResponse({ templateCode: "mult_decomposicao", templateVersion: 1, seed: 217 }, "29,40").correct).toBe(true);
    const retired = listTemplates().filter((t) => isRetired(t.code, t.version));
    expect(retired.map((t) => templateKey(t.code, t.version))).toEqual(["mult_decomposicao@1"]);
    expect(isRetired("mult_decomposicao", 2)).toBe(false);
  });

  it("finds a template by (code, version) and nothing else", () => {
    expect(getTemplate("troco_completar", 1)?.code).toBe("troco_completar");
    expect(getTemplate("troco_completar", 2)).toBeUndefined();
    expect(getTemplate("parcelado_diferenca", 1)).toBeUndefined();
    expect(templateKey("troco_completar", 1)).toBe("troco_completar@1");
  });

  it("cannot be changed from outside", () => {
    const list = listTemplates() as unknown as unknown[];
    expect(() => list.push(1)).toThrow(TypeError);
    const template = getTemplate("troco_completar", 1) as unknown as Record<string, unknown>;
    expect(() => {
      template.version = 2;
    }).toThrow(TypeError);
  });

  it("returns frozen instances", () => {
    const item = getTemplate("troco_completar", 1)!.generate(13) as unknown as { prompt: string; distractors: unknown[] };
    expect(() => {
      item.prompt = "x";
    }).toThrow(TypeError);
    expect(() => item.distractors.push(1)).toThrow(TypeError);
  });
});

describe("gradeResponse (RN-23)", () => {
  const troco = { templateCode: "troco_completar", templateVersion: 1, seed: 13 };

  it("grades from (code, version, seed) alone, in any Brazilian spelling", () => {
    for (const response of ["R$ 6,50", "6,5", "6.50", "6,50"]) {
      expect(gradeResponse(troco, response)).toEqual({ correct: true, errorCode: null, normalized: "6.5" });
    }
  });

  it("names the error of a known distractor", () => {
    expect(gradeResponse(troco, "7,50")).toEqual({ correct: false, errorCode: "errou_o_empresta_um", normalized: "7.5" });
    expect(gradeResponse(troco, "R$ 6")).toEqual({ correct: false, errorCode: "ignorou_centavos", normalized: "6" });
  });

  it("marks other wrong answers as unclassified and non-numbers as invalid", () => {
    expect(gradeResponse(troco, "3")).toEqual({ correct: false, errorCode: UNCLASSIFIED_ERROR, normalized: "3" });
    expect(gradeResponse(troco, "seis")).toEqual({ correct: false, errorCode: INVALID_RESPONSE, normalized: null });
  });

  it("grades choice items by option value", () => {
    const logic = { templateCode: "condicional_reciproca", templateVersion: 1, seed: 140 };
    expect(gradeResponse(logic, "nao_outro_motivo").correct).toBe(true);
    expect(gradeResponse(logic, " nao_outro_motivo ").correct).toBe(true);
    expect(gradeResponse(logic, "sim").errorCode).toBe("afirmou_o_consequente");
    expect(gradeResponse(logic, "nao_contrario").errorCode).toBe("concluiu_demais");
    expect(gradeResponse(logic, "talvez")).toEqual({ correct: false, errorCode: INVALID_RESPONSE, normalized: null });
  });

  it("refuses an unknown template and a seed out of range", () => {
    expect(() => gradeResponse({ ...troco, templateVersion: 9 }, "6,50")).toThrow(/unknown template troco_completar@9/);
    expect(() => gradeResponse({ ...troco, seed: 2 ** 32 }, "6,50")).toThrow(RangeError);
  });

  it("refuses to check an instance of another template", () => {
    const item = getTemplate("troco_completar", 1)!.generate(13);
    expect(() => getTemplate("adicao_compensacao", 1)!.check("6,50", item)).toThrow(/checked by adicao_compensacao@1/);
  });
});

describe("defineTemplate guards (RN-32)", () => {
  const base = { code: "teste", version: 1, level: "N0", itemType: "numeric" } as const;
  const draft = {
    prompt: "?",
    answer: "2",
    answerLabel: "2",
    distractors: [{ value: "3", label: "3", errorCode: "somou_um" }],
    explanations: { correct: "ok", byError: { somou_um: "não" } },
    params: {},
  };
  const generate = (patch: object, itemType: "numeric" | "choice" = "numeric") =>
    defineTemplate({ ...base, itemType, build: () => ({ ...draft, ...patch }) }).generate(1);

  it("accepts a valid draft", () => {
    expect(generate({}).answer).toBe("2");
  });

  it("fails generation when a distractor equals the answer or another distractor", () => {
    expect(() => generate({ distractors: [{ value: "2", label: "2", errorCode: "somou_um" }] })).toThrow(/distractor equal/);
    const twice = { value: "3", label: "3", errorCode: "somou_um" };
    expect(() => generate({ distractors: [twice, twice] })).toThrow(/distractor equal/);
  });

  it("fails generation on non-canonical numbers, numeric options or missing feedback", () => {
    expect(() => generate({ answer: "2,0" })).toThrow(/canonical/);
    expect(() => generate({ options: [{ value: "2", label: "2" }] })).toThrow(/numeric item with options/);
    expect(() => generate({ explanations: { correct: "ok", byError: {} } })).toThrow(/without explanation/);
  });

  it("fails generation on choice items with wrong options", () => {
    expect(() => generate({}, "choice")).toThrow(/2 to 4 options/);
    const options = [
      { value: "2", label: "2" },
      { value: "4", label: "4" },
    ];
    expect(() => generate({ options }, "choice")).toThrow(/options differ/);
  });
});

import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { normalizeNumber } from "./number.ts";
import { MAX_SEED } from "./random.ts";
import { getTemplate, isRetired, listTemplates, templateAudience, type AgeBand } from "./registry.ts";
import type { ItemInstance } from "./template.ts";

/**
 * Independent re-computation (E3): each oracle reads the numbers back from the prompt text, with its own parsing and
 * float arithmetic, and says what the right answer is. It shares no code with the generators.
 */
const MONEY = /R\$ ([\d.]+,\d{2})/g;
const money = (prompt: string): number[] => [...prompt.matchAll(MONEY)].map((m) => Number((m[1] ?? "").replaceAll(".", "").replace(",", ".")));
const ints = (prompt: string): number[] => [...prompt.replace(MONEY, "").matchAll(/\d+/g)].map((m) => Number(m[0]));
const toCents = (reais: number) => Math.round(reais * 100);
/** Whole numbers written the Brazilian way ("1.000" is one thousand). */
const wholes = (text: string): number[] => [...text.matchAll(/\d+(?:\.\d{3})*/g)].map((m) => Number(m[0].replaceAll(".", "")));

const ORACLES: Record<string, (item: ItemInstance) => string | number> = {
  valor_posicional: ({ prompt }) => toCents(Math.max(...money(prompt))),
  troco_completar: ({ prompt }) => {
    const [price = 0, bill = 0] = money(prompt);
    return toCents(bill - price);
  },
  adicao_compensacao: ({ prompt }) => {
    const [a = 0, b = 0] = ints(prompt);
    return (a + b) * 100;
  },
  mult_decomposicao: ({ prompt }) => {
    const [price = 0] = money(prompt);
    const [quantity = 0] = ints(prompt);
    return toCents(price * quantity);
  },
  padrao_regra_dada: ({ prompt }) => {
    const [weekly = 0] = money(prompt);
    const weeks = ints(prompt).at(-1) ?? 0;
    return toCents(weekly * weeks);
  },
  raciocinio_inverso: ({ prompt }) => {
    const [spent = 0, left = 0] = money(prompt);
    return toCents(spent + left);
  },
  // "If P then Q" and Q: P is not certain, whatever the scene.
  condicional_reciproca: () => "nao_outro_motivo",
  preco_por_unidade: ({ prompt }) => {
    const [bigTotal = 0, small = 0] = money(prompt);
    const [kilos = 1] = ints(prompt);
    return bigTotal / kilos < small ? "embalagem_grande" : "embalagem_pequena";
  },
  porcentagem_ancora: ({ prompt }) => {
    const [price = 0] = money(prompt);
    return toCents(price * 0.9);
  },
  // Does the told result equal the sum? Then "sim"; otherwise "nao" (with the right rounding).
  estimativa_inteiros: ({ prompt }) => {
    const [a = 0, b = 0, told = 0] = wholes(prompt);
    return a + b === told ? "sim" : "nao";
  },
  numeros_figurados: ({ prompt }) => {
    const figure = wholes(prompt).at(-1) ?? 0;
    return (prompt.includes("quadrado") ? figure * figure : (figure * (figure + 1)) / 2) * 100;
  },
  dobro_metade: ({ prompt }) => {
    const [n = 0] = wholes(prompt);
    return (prompt.includes("metade") ? n / 2 : n * 2) * 100;
  },
  repartir_igual: ({ prompt }) => {
    const [total = 0, people = 1] = wholes(prompt);
    return `cada_${Math.floor(total / people)}_sobra_${total % people}`;
  },
  mult_decomposicao_inteiros: ({ prompt }) => {
    const [each = 0, count = 0] = wholes(prompt);
    return each * count * 100;
  },
  estimativa_decimais: ({ prompt }) => {
    const [price = 0, told = 0] = money(prompt);
    const [count = 0] = ints(prompt);
    return toCents(price * count) === toCents(told) ? "sim" : "nao";
  },
};

const centsOf = (canonical: string) => toCents(Number(canonical));
const restrictedLevel = (item: ItemInstance) => item.level === "Nm" || item.level === "N0" || item.level === "N1";

const textsOf = (item: ItemInstance): string[] => [
  item.prompt,
  item.answerLabel,
  ...item.distractors.map((d) => d.label),
  ...item.options.map((o) => o.label),
  item.explanations.correct,
  ...Object.values(item.explanations.byError),
];

/** "R$ 1.050,00" -> 1050 reais and "00" cents; "6" or "1.000" -> 6 and 1000. A number with a decimal comma is a decimal. */
function numbersIn(text: string): { money: { reais: number; cents: string }[]; others: { value: number; decimal: boolean }[] } {
  const moneyRe = /R\$ ?(\d+(?:\.\d{3})*),(\d{2})/g;
  const money = [...text.matchAll(moneyRe)].map((m) => ({ reais: Number((m[1] ?? "").replaceAll(".", "")), cents: m[2] ?? "" }));
  const others = [...text.replace(moneyRe, " ").matchAll(/\d+(?:\.\d{3})*(,\d+)?/g)].map((m) => ({
    value: Number(m[0].replaceAll(".", "").replace(",", ".")),
    decimal: m[1] !== undefined,
  }));
  return { money, others };
}

/** Factors of each written multiplication, "6 × 49" or "6 × R$ 5,00", as whole parts. */
const multiplications = (text: string): number[][] =>
  [...text.matchAll(/(\d+(?:\.\d{3})*)(?:,\d+)? × (?:R\$ ?)?(\d+(?:\.\d{3})*)/g)].map((m) => [m[1], m[2]].map((f) => Number((f ?? "").replaceAll(".", ""))));

/** RN-143, child_6_9: factors that are place value, not a factor of two digits (p adendo-2 §1.1). */
const PLACE_VALUE_FACTORS: ReadonlySet<number> = new Set([10, 100]);

/** Context forbidden in a version whose audience has a Faixa of a minor (RN-143, RN-128). */
const MINOR_FORBIDDEN = /boleto|multa|crédito|parcel|golpe/i;

/**
 * RN-143: numeric ceiling of a Faixa, checked on every text the person reads. Returns the violations, so a fixture
 * can show that the check fails when it should.
 */
function ceilingViolations(item: ItemInstance, band: AgeBand): string[] {
  const found: string[] = [];
  for (const text of textsOf(item)) {
    const { money, others } = numbersIn(text);
    const values = [...money.map((m) => m.reais), ...others.map((o) => o.value)];
    if (band !== "teen_13_17" && band !== "adult" && MINOR_FORBIDDEN.test(text)) found.push(`forbidden context for a minor: ${text}`);
    if (band === "child_6_9") {
      if (money.some((m) => m.cents !== "00")) found.push(`cents other than ,00: ${text}`);
      if (others.some((o) => o.decimal)) found.push(`decimal number: ${text}`);
      if (values.some((v) => v > 1000)) found.push(`above 1.000: ${text}`);
      // 10 and 100 do not count: multiplying by them is place value, not a two-digit product (p adendo-2 §1.1).
      if (multiplications(text).some((factors) => factors.filter((f) => f >= 10 && !PLACE_VALUE_FACTORS.has(f)).length > 1)) {
        found.push(`two factors of two digits: ${text}`);
      }
    }
    if (band === "child_10_12") {
      if (values.some((v) => v > 10_000)) found.push(`above 10.000: ${text}`);
      for (const m of text.matchAll(/(\d+)%/g)) if (![10, 25, 50].includes(Number(m[1]))) found.push(`percentage other than 10, 25, 50: ${text}`);
    }
  }
  return found;
}

function checkInstance(seed: number, item: ItemInstance, again: ItemInstance): void {
  // Determinism: same seed, same instance.
  expect(again).toEqual(item);
  expect(item.seed).toBe(seed);

  // Answer agrees with the independent oracle.
  const oracle = ORACLES[item.templateCode]?.(item);
  if (item.itemType === "numeric") expect(centsOf(item.answer)).toBe(oracle);
  else if (typeof oracle === "number") expect(item.answer).toBe(String(oracle / 100));
  else expect(item.answer).toBe(oracle);

  // Distractors: at least one, distinct among themselves and from the answer, each with a named error and feedback.
  const values = [item.answer, ...item.distractors.map((d) => d.value)];
  const labels = [item.answerLabel, ...item.distractors.map((d) => d.label)];
  expect(item.distractors.length).toBeGreaterThan(0);
  expect(new Set(values).size).toBe(values.length);
  expect(new Set(labels).size).toBe(labels.length);
  for (const d of item.distractors) {
    expect(d.errorCode).toMatch(/^[a-z]+(_[a-z]+)*$/);
    expect(item.explanations.byError[d.errorCode]?.length).toBeGreaterThan(0);
  }
  expect(item.explanations.correct.length).toBeGreaterThan(0);

  // Grading: the answer is right; each distractor gives its error code.
  const check = (response: string) =>
    listTemplates()
      .find((t) => t.code === item.templateCode && t.version === item.templateVersion)
      ?.check(response, item);
  expect(check(item.answer)).toEqual({ correct: true, errorCode: null, normalized: item.answer });
  for (const d of item.distractors) expect(check(d.value)?.errorCode).toBe(d.errorCode);

  // Level restrictions (RN-33): money always with 2 decimals; N0 and N1 results in multiples of R$ 0,50.
  const texts = [item.prompt, item.answerLabel, ...labels, item.explanations.correct, ...Object.values(item.explanations.byError)];
  for (const text of texts) {
    for (const match of text.matchAll(/R\$ ?(\S*)/g)) expect(match[1]).toMatch(/^\d{1,3}(\.\d{3})*,\d{2}/);
  }
  // RN-33 for every text of a version not retired: in Nm, N0 and N1, money only in multiples of R$ 0,50.
  if (restrictedLevel(item) && !isRetired(item.templateCode, item.templateVersion)) {
    for (const text of texts) for (const m of numbersIn(text).money) expect(["00", "50"], text).toContain(m.cents);
  }

  // RN-143: the ceiling of each Faixa in the version's audience. MJ-13: "jardim" is the faith space, never a Template word.
  for (const band of templateAudience(item.templateCode, item.templateVersion) ?? []) expect(ceilingViolations(item, band)).toEqual([]);
  for (const text of texts) expect(text).not.toMatch(/jardim/i);
  // p §7.2: no numerology, whatever the guide.
  for (const text of texts) expect(text).not.toMatch(/perfeito|sagrad|seu número|da sorte/i);

  if (item.itemType === "numeric") {
    // The label the person reads grades the same as the canonical answer.
    expect(check(item.answerLabel)?.correct).toBe(true);
    for (const d of item.distractors) expect(check(d.label)?.errorCode).toBe(d.errorCode);
    for (const value of values) {
      expect(normalizeNumber(value)).toBe(value);
      expect(centsOf(value)).toBeGreaterThan(0);
    }
    // RN-33 holds for every version not retired, with no list of exceptions (J1).
    if (restrictedLevel(item) && !isRetired(item.templateCode, item.templateVersion)) expect(centsOf(item.answer) % 50).toBe(0);
  } else {
    expect(item.options.map((o) => o.value).sort()).toEqual([...values].sort());
    expect(item.options.length).toBeGreaterThanOrEqual(2);
    expect(item.options.length).toBeLessThanOrEqual(4);
    if (item.templateCode === "valor_posicional") for (const value of values) expect(Number(value) % 1).toBe(0);
  }
}

describe.each(listTemplates().map((t) => [`${t.code}@${t.version}`, t] as const))("%s", (_key, template) => {
  it("holds its properties for 10.000 seeds", () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: MAX_SEED }), (seed) => {
        checkInstance(seed, template.generate(seed), template.generate(seed));
      }),
      { numRuns: 10_000 },
    );
    // 10.000 runs with coverage, next to the other packages under turbo, can pass the 5 s default.
  }, 30_000);

  it("works with seeds above 2^31 and at the edges", () => {
    for (const seed of [0, 2 ** 31 - 1, 2 ** 31, 2 ** 31 + 1, 3_000_000_000, MAX_SEED]) {
      checkInstance(seed, template.generate(seed), template.generate(seed));
    }
    expect(template.generate(2 ** 31 + 5)).not.toEqual(template.generate(5));
  });

  it("rejects seeds outside 0..2^32-1", () => {
    for (const seed of [-1, MAX_SEED + 1, 1.5, Number.NaN]) expect(() => template.generate(seed)).toThrow(RangeError);
  });

  it("varies across seeds", () => {
    const prompts = new Set(Array.from({ length: 200 }, (_, seed) => template.generate(seed).prompt));
    expect(prompts.size).toBeGreaterThan(10);
  });
});

describe("RN-143 ceilings catch what they should (fixtures)", () => {
  const base = getTemplate("estimativa_inteiros", 1)!.generate(1);
  const withPrompt = (prompt: string): ItemInstance => ({ ...base, prompt });

  it("child_6_9 refuses cents other than ,00, decimals, numbers above 1.000 and two two-digit factors", () => {
    expect(ceilingViolations(withPrompt("Custa R$ 4,50."), "child_6_9")).toHaveLength(1);
    expect(ceilingViolations(withPrompt("Pesa 2,5 kg."), "child_6_9")).toHaveLength(1);
    expect(ceilingViolations(withPrompt("São 1.200 pães."), "child_6_9")).toHaveLength(1);
    expect(ceilingViolations(withPrompt("Quanto é 12 × 34?"), "child_6_9")).toHaveLength(1);
    expect(ceilingViolations(withPrompt("Quanto é 6 × 49? R$ 1.000,00."), "child_6_9")).toEqual([]);
  });

  it("child_6_9 does not count 10 and 100 as factors of two digits (p adendo-2 §1.1)", () => {
    expect(ceilingViolations(withPrompt("Em 10 semanas: 10 × R$ 30,00 = R$ 300,00."), "child_6_9")).toEqual([]);
    expect(ceilingViolations(withPrompt("Quanto é 10 × 30?"), "child_6_9")).toEqual([]);
    expect(ceilingViolations(withPrompt("Quanto é 10 × 100?"), "child_6_9")).toEqual([]);
    expect(ceilingViolations(withPrompt("Quanto é 12 × 34?"), "child_6_9")).toHaveLength(1);
  });

  it("padrao_regra_dada@1 passes the ceiling of child_6_9 with the exemption (p adendo-2 §1.2)", () => {
    const template = getTemplate("padrao_regra_dada", 1)!;
    expect(templateAudience("padrao_regra_dada", 1)).toContain("child_6_9");
    for (let seed = 0; seed < 10_000; seed++) expect(ceilingViolations(template.generate(seed), "child_6_9")).toEqual([]);
  });

  it("child_10_12 refuses numbers above 10.000 and percentages other than 10, 25 and 50", () => {
    expect(ceilingViolations(withPrompt("Custa R$ 10.500,00."), "child_10_12")).toHaveLength(1);
    expect(ceilingViolations(withPrompt("Tem 20% de desconto."), "child_10_12")).toHaveLength(1);
    expect(ceilingViolations(withPrompt("Tem 25% de desconto e custa R$ 4,90."), "child_10_12")).toEqual([]);
  });

  it("refuses the context of boleto, multa, crédito, parcelamento and golpe for a minor, not for an adult", () => {
    for (const word of ["boleto", "multa", "crédito", "parcelamento", "golpe"]) {
      expect(ceilingViolations(withPrompt(`Fala de ${word}.`), "child_10_12")).toHaveLength(1);
      expect(ceilingViolations(withPrompt(`Fala de ${word}.`), "adult")).toEqual([]);
    }
  });
});

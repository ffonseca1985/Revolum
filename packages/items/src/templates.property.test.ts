import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { normalizeNumber } from "./number.ts";
import { MAX_SEED } from "./random.ts";
import { isRetired, listTemplates } from "./registry.ts";
import type { ItemInstance } from "./template.ts";

/**
 * Independent re-computation (E3): each oracle reads the numbers back from the prompt text, with its own parsing and
 * float arithmetic, and says what the right answer is. It shares no code with the generators.
 */
const MONEY = /R\$ ([\d.]+,\d{2})/g;
const money = (prompt: string): number[] => [...prompt.matchAll(MONEY)].map((m) => Number((m[1] ?? "").replaceAll(".", "").replace(",", ".")));
const ints = (prompt: string): number[] => [...prompt.replace(MONEY, "").matchAll(/\d+/g)].map((m) => Number(m[0]));
const toCents = (reais: number) => Math.round(reais * 100);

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
};

const centsOf = (canonical: string) => toCents(Number(canonical));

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
  if (item.itemType === "numeric") {
    // The label the person reads grades the same as the canonical answer.
    expect(check(item.answerLabel)?.correct).toBe(true);
    for (const d of item.distractors) expect(check(d.label)?.errorCode).toBe(d.errorCode);
    for (const value of values) {
      expect(normalizeNumber(value)).toBe(value);
      expect(centsOf(value)).toBeGreaterThan(0);
    }
    // RN-33 holds for every version not retired, with no list of exceptions (J1).
    const restricted = item.level === "Nm" || item.level === "N0" || item.level === "N1";
    if (restricted && !isRetired(item.templateCode, item.templateVersion)) expect(centsOf(item.answer) % 50).toBe(0);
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

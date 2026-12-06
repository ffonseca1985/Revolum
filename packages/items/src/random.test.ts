import { Buffer } from "node:buffer";
import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { MAX_SEED, createRng, fnv1a32, isValidSeed, mulberry32, seedForSlot } from "./random.ts";

/** Reference FNV-1a written apart from the engine, over Node's own UTF-8 encoder. */
function referenceFnv1a32(text: string): number {
  let hash = 2166136261n;
  for (const byte of Buffer.from(text, "utf8")) hash = ((hash ^ BigInt(byte)) * 16777619n) % 2n ** 32n;
  return Number(hash);
}

describe("seeds (§8.4)", () => {
  it("accepts only integers in 0..2^32-1", () => {
    expect(isValidSeed(0)).toBe(true);
    expect(isValidSeed(MAX_SEED)).toBe(true);
    expect(isValidSeed(MAX_SEED + 1)).toBe(false);
    expect(isValidSeed(-1)).toBe(false);
    expect(isValidSeed(1.5)).toBe(false);
    expect(isValidSeed(Number.NaN)).toBe(false);
  });
});

describe("mulberry32 (RN-30)", () => {
  it("is deterministic and stays in [0, 1)", () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: MAX_SEED }), (seed) => {
        const a = mulberry32(seed);
        const b = mulberry32(seed);
        for (let i = 0; i < 8; i++) {
          const x = a();
          expect(x).toBe(b());
          expect(x).toBeGreaterThanOrEqual(0);
          expect(x).toBeLessThan(1);
        }
      }),
      { numRuns: 2000 },
    );
  });

  it("matches the reference stream", () => {
    const next = mulberry32(0);
    expect([next(), next(), next()]).toEqual([0.26642920868471265, 0.0003297457005828619, 0.2232720274478197]);
  });

  it("gives seeds above 2^31 their own stream, distinct from seed - 2^31", () => {
    const high = 2 ** 31 + 12345;
    expect(mulberry32(high)()).not.toBe(mulberry32(12345)());
    expect(mulberry32(MAX_SEED)()).not.toBe(mulberry32(0)());
    expect(mulberry32(MAX_SEED)()).toBe(mulberry32(MAX_SEED)());
  });
});

describe("fnv1a32", () => {
  it("matches the published test vectors", () => {
    expect(fnv1a32("")).toBe(0x811c9dc5);
    expect(fnv1a32("a")).toBe(0xe40c292c);
    expect(fnv1a32("foobar")).toBe(0xbf9cf968);
  });

  it("matches a reference implementation on any text, accents and emoji included", () => {
    fc.assert(
      fc.property(fc.string({ unit: "binary" }), (text) => {
        const hash = fnv1a32(text);
        expect(hash).toBe(referenceFnv1a32(text));
        expect(isValidSeed(hash)).toBe(true);
      }),
      { numRuns: 2000 },
    );
    expect(fnv1a32("ação 👍")).toBe(referenceFnv1a32("ação 👍"));
  });

  it("derives the slot seed from attempt id and slot (RN-24)", () => {
    const attemptId = "0b9c3a52-7f1e-4c4e-9a66-2f1d1c7e8a10";
    expect(seedForSlot(attemptId, 3)).toBe(fnv1a32(`${attemptId}:3`));
    expect(seedForSlot(attemptId, 99)).not.toBe(seedForSlot(attemptId, 3));
  });

  it("produces seeds above 2^31", () => {
    const seeds = Array.from({ length: 64 }, (_, slot) => seedForSlot("attempt", slot));
    expect(seeds.some((seed) => seed > 2 ** 31)).toBe(true);
  });
});

describe("createRng", () => {
  it("draws integers within bounds and shuffles without losing items", () => {
    const rng = createRng(2 ** 31 + 7);
    for (let i = 0; i < 1000; i++) {
      const n = rng.int(3, 9);
      expect(n).toBeGreaterThanOrEqual(3);
      expect(n).toBeLessThanOrEqual(9);
    }
    expect(rng.shuffle([1, 2, 3, 4]).sort()).toEqual([1, 2, 3, 4]);
    expect(() => rng.pick([])).toThrow(RangeError);
  });
});

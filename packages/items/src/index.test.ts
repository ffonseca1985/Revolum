import { describe, expect, it } from "vitest";
import { MAX_SEED, isValidSeed } from "./index.ts";

describe("@evolum/items", () => {
  it("accepts only integer seeds in 0..2^32-1 (§8.4)", () => {
    expect(isValidSeed(0)).toBe(true);
    expect(isValidSeed(MAX_SEED)).toBe(true);
    expect(isValidSeed(MAX_SEED + 1)).toBe(false);
    expect(isValidSeed(-1)).toBe(false);
    expect(isValidSeed(1.5)).toBe(false);
  });
});

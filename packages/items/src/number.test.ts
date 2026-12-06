import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { centsToCanonical, formatMoney, normalizeNumber } from "./number.ts";

describe("normalizeNumber (RN-31)", () => {
  it('reads "R$ 6,50", "6,5" and "6.50" as the same number', () => {
    const forms = ["R$ 6,50", "6,5", "6.50", "R$6,50", " 6,50 ", "r$ 6,5", "6,50 ", "R$ 6,50", "06,50"];
    for (const form of forms) expect(normalizeNumber(form)).toBe("6.5");
  });

  it("reads dots as thousands separators when grouped by three", () => {
    expect(normalizeNumber("1.050")).toBe("1050");
    expect(normalizeNumber("R$ 1.500,00")).toBe("1500");
    expect(normalizeNumber("12.345.678")).toBe("12345678");
    expect(normalizeNumber("1.234,5")).toBe("1234.5");
    expect(normalizeNumber("1 500")).toBe("1500");
  });

  it("reads integers, zeros, decimals without integer part and negatives", () => {
    expect(normalizeNumber("77")).toBe("77");
    expect(normalizeNumber("R$ 90,00")).toBe("90");
    expect(normalizeNumber("0")).toBe("0");
    expect(normalizeNumber("0,00")).toBe("0");
    expect(normalizeNumber(",5")).toBe("0.5");
    expect(normalizeNumber(".5")).toBe("0.5");
    expect(normalizeNumber("1.5")).toBe("1.5");
    expect(normalizeNumber("29.4")).toBe("29.4");
    expect(normalizeNumber("-3,50")).toBe("-3.5");
    expect(normalizeNumber("-0")).toBe("0");
  });

  it("rejects text that is not a number", () => {
    for (const text of ["", " ", "R$", "abc", "6,5,0", "1,500.00", "1.50.0", "6,", "6.", "1.2345,6", "seis", "6/2", "-", "1e3"]) {
      expect(normalizeNumber(text)).toBeNull();
    }
  });

  it("round-trips any amount written as money", () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 10_000_000_00 }), (cents) => {
        expect(normalizeNumber(formatMoney(cents))).toBe(centsToCanonical(cents));
        expect(normalizeNumber(centsToCanonical(cents))).toBe(centsToCanonical(cents));
      }),
      { numRuns: 10_000 },
    );
  });
});

describe("money formatting (RN-33)", () => {
  it("always writes two decimals and groups thousands", () => {
    expect(formatMoney(650)).toBe("R$ 6,50");
    expect(formatMoney(150_000)).toBe("R$ 1.500,00");
    expect(formatMoney(5)).toBe("R$ 0,05");
    expect(formatMoney(123_456_789)).toBe("R$ 1.234.567,89");
  });

  it("writes the canonical form without trailing zeros", () => {
    expect(centsToCanonical(650)).toBe("6.5");
    expect(centsToCanonical(7700)).toBe("77");
    expect(centsToCanonical(2940)).toBe("29.4");
    expect(centsToCanonical(5)).toBe("0.05");
    expect(centsToCanonical(0)).toBe("0");
  });
});

import { describe, expect, it } from "vitest";
import { contrastRatio, hueSaturation, isHelpHue, luminance, PATH_SYMBOLS, PATH_THEMES } from "./domain/path-look.ts";
import { repoTree } from "./fixture-harness.ts";

describe("RN-138: color math", () => {
  it("luminance and contrast follow WCAG 2.2", () => {
    expect(luminance("#000000")).toBe(0);
    expect(luminance("#ffffff")).toBeCloseTo(1, 6);
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 6);
    expect(contrastRatio("#ffffff", "#000000")).toBeCloseTo(21, 6);
    // tokens.css: ink on canvas 15.2:1, white on help 6.6:1.
    expect(contrastRatio("#14203a", "#f6f8fc")).toBeCloseTo(15.2, 1);
    expect(contrastRatio("#ffffff", "#b42318")).toBeCloseTo(6.6, 1);
  });

  it("hue and saturation in HSL", () => {
    expect(hueSaturation("#ff0000")).toEqual({ hue: 0, saturation: 1 });
    expect(hueSaturation("#808080")).toEqual({ hue: 0, saturation: 0 });
    expect(hueSaturation("#0000ff").hue).toBeCloseTo(240, 6);
    expect(hueSaturation("#ff00ff").hue).toBeCloseTo(300, 6);
  });

  it("red and orange of help fail; gray, brown and the A2 colors pass", () => {
    for (const color of ["#b42318", "#ff0000", "#9a4a00", "#e8590c", "#ffb547"]) expect(isHelpHue(color), color).toBe(true);
    for (const color of ["#808080", "#5a4a3f", "#1f5f3f", "#2f45a3", "#6b3e91", "#0b5f6b", "#1d6a72", "#a3a300"]) expect(isHelpHue(color), color).toBe(false);
  });
});

describe("RN-138 on the repository Trilhas", () => {
  const paths = [...repoTree()].filter(([file]) => file.startsWith("content/paths/")).map(([, data]) => data as { code: string; symbol: string; color: string });

  it("every Trilha uses a symbol of the catalog, and every catalog symbol is unique", () => {
    expect(new Set(PATH_SYMBOLS).size).toBe(PATH_SYMBOLS.length);
    for (const path of paths) expect(PATH_SYMBOLS, path.code).toContain(path.symbol);
  });

  it("every Trilha color reaches 4.5:1 on each surface of each theme, and its text on it too", () => {
    for (const path of paths) {
      for (const theme of PATH_THEMES) {
        for (const surface of Object.values(theme.surfaces)) expect(contrastRatio(path.color, surface), `${path.code} on ${surface}`).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(theme.onColor, path.color), `${path.code} text`).toBeGreaterThanOrEqual(4.5);
      }
      expect(isHelpHue(path.color), path.code).toBe(false);
    }
  });
});

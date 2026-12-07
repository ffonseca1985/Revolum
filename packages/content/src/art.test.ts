import { describe, expect, it } from "vitest";
import { ART_BUDGET, checkArtBudget } from "./domain/art.ts";

const KB = 1024;
const rules = (issues: { rule: string; file: string }[]) => issues.map((i) => `${i.rule} ${i.file}`);

describe("art budget (RNF-01, J4)", () => {
  it("no art yet: nothing to report", () => {
    expect(checkArtBudget([])).toEqual([]);
    expect(checkArtBudget([{ path: "content/art/LICENSES.md", gzipBytes: 900 * KB }])).toEqual([]);
  });

  it("a Trilha within 150 KB gzip passes; above it fails", () => {
    const ok = [
      { path: "content/art/paths/raciocinio-6-8/symbol.svg", gzipBytes: 20 * KB },
      { path: "content/art/paths/raciocinio-6-8/region/background.webp", gzipBytes: 130 * KB },
    ];
    expect(checkArtBudget(ok)).toEqual([]);
    const over = [...ok, { path: "content/art/paths/raciocinio-6-8/region/trees.svg", gzipBytes: 1 }];
    expect(rules(checkArtBudget(over))).toEqual(["RNF-01 content/art/paths/raciocinio-6-8"]);
  });

  it("a Guia pose above 12 KB fails", () => {
    const pose = { path: "content/art/guides/pitagoras/talking.svg", gzipBytes: ART_BUDGET.poseBytes };
    expect(checkArtBudget([pose])).toEqual([]);
    expect(rules(checkArtBudget([{ ...pose, gzipBytes: ART_BUDGET.poseBytes + 1 }]))).toEqual(["RNF-01 content/art/guides/pitagoras/talking.svg"]);
  });

  it("the Guia's poses count toward each Trilha that uses it", () => {
    const files = [
      { path: "content/art/paths/raciocinio-6-8/region.webp", gzipBytes: 120 * KB },
      ...[1, 2, 3].map((n) => ({ path: `content/art/guides/pitagoras/pose-${n}.svg`, gzipBytes: 11 * KB })),
    ];
    expect(checkArtBudget(files)).toEqual([]);
    const issues = checkArtBudget(files, new Map([["raciocinio-6-8", "pitagoras"]]));
    expect(rules(issues)).toEqual(["RNF-01 content/art/paths/raciocinio-6-8"]);
    expect(issues[0]!.message).toContain("com o Guia pitagoras");
  });

  it("files outside the layout or in another format fail", () => {
    const issues = checkArtBudget([
      { path: "content/art/loose.svg", gzipBytes: 1 },
      { path: "content/art/guides/pitagoras.svg", gzipBytes: 1 },
      { path: "content/art/guides/pitagoras/extra/pose.svg", gzipBytes: 1 },
      { path: "content/art/sprites/x/a.svg", gzipBytes: 1 },
      { path: "content/art/paths/raciocinio-6-8/anim.json", gzipBytes: 1 },
    ]);
    expect(issues).toHaveLength(5);
    expect(issues.every((i) => i.level === "error" && i.rule === "RNF-01")).toBe(true);
  });
});

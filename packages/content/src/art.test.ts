import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { ART_BUDGET, checkArtBudget, guideArtIssues, svgArtIssues } from "./domain/art.ts";
import type { Guide } from "./domain/schemas.ts";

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

const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><defs><linearGradient id="g"/></defs><rect fill="url(#g)" width="10" height="10"/></svg>';

describe("SVG art rules (RN-139, I11, I28; J7b)", () => {
  const at = (text: string) => svgArtIssues([{ path: "content/art/guides/pitagoras/neutral.svg", text }]).map((i) => i.rule);

  it("a still vector drawing with local references passes; raster files are not read", () => {
    expect(at(SVG)).toEqual([]);
    expect(at(SVG.replace("url(#g)", "url('#g')"))).toEqual([]);
    expect(svgArtIssues([{ path: "content/art/paths/x/bg.webp", text: null }])).toEqual([]);
  });

  it("refuses script, handlers, embedded raster, outside references and animation", () => {
    expect(at("<p>não é svg</p>")).toEqual(["RN-139"]);
    expect(at(SVG.replace("</svg>", "<script>alert(1)</script></svg>"))).toEqual(["RN-139"]);
    expect(at(SVG.replace("<rect", '<rect onclick="x()"'))).toEqual(["RN-139"]);
    expect(at(SVG.replace("</svg>", '<image href="#a"/></svg>'))).toEqual(["RN-139"]);
    expect(at(SVG.replace("url(#g)", "url(https://example.com/a.svg#g)"))).toEqual(["I11"]);
    expect(at(SVG.replace("</svg>", '<use href="https://example.com/a.svg#x"/></svg>'))).toEqual(["I11"]);
    expect(at(SVG.replace("</svg>", '<animate attributeName="opacity"/></svg>'))).toEqual(["I28"]);
    expect(at(SVG.replace("</svg>", "<style>@keyframes a{}</style></svg>"))).toEqual(["I28"]);
  });
});

describe("Guia poses and their drawings (RN-120; J7b)", () => {
  const guide = (poses: string[]) => ({
    file: "content/guides/pitagoras.yaml",
    value: { code: "pitagoras", poses: poses.map((id) => ({ id, alt: `Pose ${id}` })) } as unknown as Guide,
  });
  const svg = (pose: string, ext = "svg") => ({ path: `content/art/guides/pitagoras/${pose}.${ext}`, text: ext === "svg" ? SVG : null });
  const lines = (issues: { rule: string; file: string; field?: string }[]) => issues.map((i) => `${i.rule} ${i.file}${i.field ? ` ${i.field}` : ""}`);

  it("every declared pose has its SVG and every SVG is a declared pose", () => {
    expect(guideArtIssues([guide(["neutral", "thinking"])], [svg("neutral"), svg("thinking")])).toEqual([]);
  });

  it("a pose without a drawing fails on the Guia file", () => {
    expect(lines(guideArtIssues([guide(["neutral", "thinking"])], [svg("neutral")]))).toEqual(["RN-120 content/guides/pitagoras.yaml poses.1"]);
  });

  it("a drawing without a pose, of an unknown Guia, or in raster fails on the art file", () => {
    const issues = guideArtIssues([guide(["neutral"])], [svg("neutral"), svg("waving"), svg("neutral", "png"), { path: "content/art/guides/zeus/a.svg", text: SVG }]);
    expect(lines(issues)).toEqual([
      "RN-120 content/art/guides/pitagoras/waving.svg",
      "RN-120 content/art/guides/pitagoras/neutral.png",
      "RN-120 content/art/guides/zeus/a.svg",
    ]);
  });
});

describe("the drawings of the repository (J7b)", () => {
  const ART = path.resolve(import.meta.dirname, "../../../content/art/guides");
  const files = readdirSync(ART).flatMap((code) => readdirSync(path.join(ART, code)).map((file) => path.join(ART, code, file)));

  it("each pose is an SVG within 12 KB gzip, with no forbidden content", () => {
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const text = readFileSync(file, "utf8");
      expect(gzipSync(text, { level: 9 }).length).toBeLessThanOrEqual(ART_BUDGET.poseBytes);
      expect(svgArtIssues([{ path: file, text }])).toEqual([]);
    }
  });

  it("no halo, no religious or numerological sign: no circle centred behind the head, no triangle of dots", () => {
    for (const file of files) {
      const text = readFileSync(file, "utf8");
      // The head is centred at x=60; a disc or ring around it would read as a halo (RN-139, no religious symbol).
      expect(text).not.toMatch(/<circle cx="60" cy="5\d" r="(?:2[5-9]|[3-9]\d)"/);
      expect(text).not.toMatch(/tetrakt|cross|cruz|star-of|estrela/i);
    }
  });
});

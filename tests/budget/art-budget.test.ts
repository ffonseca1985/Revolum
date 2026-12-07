import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { incompressible } from "./incompressible.ts";

const REPO_ROOT = path.resolve(import.meta.dirname, "../..");
const work = mkdtempSync(path.join(tmpdir(), "evolum-art-"));
afterAll(() => rmSync(work, { recursive: true, force: true }));

/**
 * Runs `pnpm content:build` against an art folder built by the test, writing packs to a scratch folder. The folder
 * starts as a copy of content/art/guides, because every declared pose needs its drawing (RN-120, J7b).
 */
function contentBuild(art: Record<string, Buffer | string>) {
  const dir = mkdtempSync(path.join(work, "art-"));
  cpSync(path.join(REPO_ROOT, "content/art/guides"), path.join(dir, "guides"), { recursive: true });
  for (const [file, data] of Object.entries(art)) {
    mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    writeFileSync(path.join(dir, file), data);
  }
  const result = spawnSync(process.execPath, ["scripts/content-build.ts", `--out=${path.join(dir, "packs")}`, `--art=${dir}`], {
    cwd: REPO_ROOT,
    encoding: "utf8",
    env: { ...process.env, CONTENT_TODAY: "2026-12-06" },
  });
  return { status: result.status, output: `${result.stdout}${result.stderr}` };
}

/** RNF-01 and RN-139 item 2: content:build fails when a Trilha's art passes 150 KB gzip (J4). */
describe("content:build art budget", () => {
  it("passes with no art and with art within budget", () => {
    expect(contentBuild({}).status).toBe(0);
    const ok = contentBuild({
      "LICENSES.md": "Arte original (teste).",
      "paths/fixture-path/symbol.svg": '<svg xmlns="http://www.w3.org/2000/svg"/>',
      // A declared pose replaced by a 10 KB drawing (still SVG, still within 12 KB gzip).
      "guides/pitagoras/neutral.svg": `<svg xmlns="http://www.w3.org/2000/svg"><desc>${incompressible(7 * 1024).toString("base64")}</desc></svg>`,
    });
    expect(ok.output).toContain("0 erro(s)");
    expect(ok.status).toBe(0);
  });

  it("writes the Guia poses as {hash}.svg next to the packs, listed in manifest.art (J7b)", () => {
    const dir = mkdtempSync(path.join(work, "out-"));
    const result = spawnSync(process.execPath, ["scripts/content-build.ts", "--include-draft", `--out=${dir}`], {
      cwd: REPO_ROOT,
      encoding: "utf8",
      env: { ...process.env, CONTENT_TODAY: "2026-12-06" },
    });
    expect(result.status).toBe(0);
    const manifest = JSON.parse(readFileSync(path.join(dir, "manifest.json"), "utf8")) as { art: Record<string, string> };
    expect(Object.keys(manifest.art).sort()).toEqual(
      ["explaining", "neutral", "thinking"].flatMap((pose) => [`guides/pitagoras/${pose}`, `guides/socrates/${pose}`]).sort(),
    );
    for (const [id, hash] of Object.entries(manifest.art)) {
      expect(readFileSync(path.join(dir, `${hash}.svg`), "utf8")).toBe(readFileSync(path.join(REPO_ROOT, `content/art/${id}.svg`), "utf8"));
    }
    expect(readdirSync(dir).filter((file) => file.endsWith(".svg"))).toHaveLength(6);
  });

  it("fails when a declared pose has no drawing", () => {
    const dir = mkdtempSync(path.join(work, "art-"));
    const result = spawnSync(process.execPath, ["scripts/content-build.ts", `--out=${path.join(dir, "packs")}`, `--art=${dir}`], {
      cwd: REPO_ROOT,
      encoding: "utf8",
      env: { ...process.env, CONTENT_TODAY: "2026-12-06" },
    });
    expect(result.status).toBe(1);
    expect(`${result.stdout}${result.stderr}`).toContain("pose neutral sem desenho em content/art/guides/pitagoras/neutral.svg");
    expect(existsSync(path.join(dir, "packs"))).toBe(false);
  });

  it("fails with a fixture above 150 KB gzip", () => {
    const { status, output } = contentBuild({ "paths/fixture-path/background.webp": incompressible(151 * 1024) });
    expect(status).toBe(1);
    expect(output).toMatch(/content\/art\/paths\/fixture-path: arte da Trilha com 151\.\d KB gzip; o limite é 150\.0 KB \(regra RNF-01\)/);
  });

  it("fails with a Guia pose above 12 KB gzip", () => {
    const { status, output } = contentBuild({ "guides/fixture-guide/talking.svg": incompressible(13 * 1024) });
    expect(status).toBe(1);
    expect(output).toContain("content/art/guides/fixture-guide/talking.svg: pose de Guia");
  });
});

import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { incompressible } from "./incompressible.ts";

const REPO_ROOT = path.resolve(import.meta.dirname, "../..");
const work = mkdtempSync(path.join(tmpdir(), "evolum-art-"));
afterAll(() => rmSync(work, { recursive: true, force: true }));

/** Runs `pnpm content:build` against an art folder built by the test, writing packs to a scratch folder. */
function contentBuild(art: Record<string, Buffer | string>) {
  const dir = mkdtempSync(path.join(work, "art-"));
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
      "guides/fixture-guide/talking.svg": incompressible(10 * 1024),
    });
    expect(ok.output).toContain("0 erro(s)");
    expect(ok.status).toBe(0);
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

import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { BUDGET, initialAssets, measureBudget, overBudget, type Budget } from "./bundle-budget.ts";

const KB = 1024;
const work = mkdtempSync(path.join(tmpdir(), "evolum-budget-"));
afterAll(() => rmSync(work, { recursive: true, force: true }));

/** A fake .next with the prerendered /day/1 loading the given chunks (random bytes: gzip cannot shrink them). */
function fakeBuild(chunks: Record<string, number>): string {
  const nextDir = mkdtempSync(path.join(work, "next-"));
  mkdirSync(path.join(nextDir, "static/chunks"), { recursive: true });
  mkdirSync(path.join(nextDir, "server/app/day"), { recursive: true });
  for (const [name, size] of Object.entries(chunks)) writeFileSync(path.join(nextDir, "static/chunks", name), randomBytes(size));
  writeFileSync(path.join(nextDir, "static/chunks/polyfill.js"), randomBytes(400 * KB));
  const scripts = Object.keys(chunks).map((name) => `<script src="/_next/static/chunks/${name}" async=""></script>`);
  const html = `<html><head>${scripts.join("")}<script src="/_next/static/chunks/polyfill.js" noModule=""></script></head><body></body></html>`;
  writeFileSync(path.join(nextDir, "server/app/day/1.html"), html);
  return nextDir;
}

const noPacks = path.join(work, "no-packs");

describe("bundle budget (RNF-01, J4)", () => {
  it("reads module scripts and stylesheets from the prerendered HTML, without noModule polyfills", () => {
    const html =
      '<link rel="stylesheet" href="/_next/static/chunks/a.css" data-precedence="next"/><link rel="preload" as="script" href="/_next/static/chunks/b.js"/>' +
      '<script src="/_next/static/chunks/b.js" async=""></script><script src="/_next/static/chunks/p.js" noModule=""></script><script>inline()</script>';
    expect(initialAssets(html)).toEqual({ js: ["/_next/static/chunks/b.js"], css: ["/_next/static/chunks/a.css"] });
  });

  it("the budget is the one of the specification", () => {
    expect(BUDGET.routes.find((r) => r.route === "/day/1")).toMatchObject({ initialJsBytes: 150 * KB, firstVisitBytes: 500 * KB });
    expect(BUDGET.packBytes).toBe(100 * KB);
    expect(BUDGET.lazy).toEqual([{ name: "Moldura", entry: "lib/frame/index.ts", maxBytes: 15 * KB }]);
  });

  it("passes within budget; the Moldura is pending while its entry does not exist", async () => {
    const measurements = await measureBudget({ nextDir: fakeBuild({ "a.js": 60 * KB, "b.js": 60 * KB }), packsDir: noPacks });
    expect(overBudget(measurements)).toEqual([]);
    expect(measurements.find((m) => m.label.startsWith("Moldura"))?.pending).toBe("a entrada ainda não existe");
  });

  it("fails with a fixture bundle above 150 KB gzip", async () => {
    const measurements = await measureBudget({ nextDir: fakeBuild({ "a.js": 100 * KB, "b.js": 60 * KB }), packsDir: noPacks });
    expect(overBudget(measurements).map((m) => m.label)).toEqual(["/day/1: JS inicial (2 arquivos)"]);
  });

  it("fails with a pack above 100 KB gzip", async () => {
    const packsDir = mkdtempSync(path.join(work, "packs-"));
    writeFileSync(path.join(packsDir, "manifest.json"), randomBytes(200 * KB));
    writeFileSync(path.join(packsDir, "abc.json"), randomBytes(101 * KB));
    const measurements = await measureBudget({ nextDir: fakeBuild({ "a.js": 10 * KB }), packsDir });
    expect(overBudget(measurements).map((m) => m.label)).toEqual(["pack abc.json"]);
  });

  it("fails with a lazy entry (Moldura) above 15 KB gzip", async () => {
    const appRoot = mkdtempSync(path.join(work, "app-"));
    mkdirSync(path.join(appRoot, "lib/frame"), { recursive: true });
    writeFileSync(path.join(appRoot, "lib/frame/small.ts"), 'export const frame = () => "ok";\n');
    writeFileSync(path.join(appRoot, "lib/frame/big.ts"), `export const art = ${JSON.stringify(randomBytes(24 * KB).toString("base64"))};\n`);
    const budget: Budget = {
      ...BUDGET,
      lazy: [
        { name: "small", entry: "lib/frame/small.ts", maxBytes: 15 * KB },
        { name: "big", entry: "lib/frame/big.ts", maxBytes: 15 * KB },
      ],
    };
    const measurements = await measureBudget({ nextDir: fakeBuild({ "a.js": 10 * KB }), packsDir: noPacks, appRoot, budget });
    expect(overBudget(measurements).map((m) => m.label)).toEqual(["big (lib/frame/big.ts, por import())"]);
  });

  it("the CLI exits 1 above budget and 0 within it", () => {
    const cli = (nextDir: string) =>
      spawnSync(process.execPath, ["scripts/check-bundle-budget.ts", `--next-dir=${nextDir}`, `--packs-dir=${noPacks}`], {
        cwd: path.resolve(import.meta.dirname, ".."),
        encoding: "utf8",
      });
    const over = cli(fakeBuild({ "a.js": 151 * KB }));
    expect(over.status).toBe(1);
    expect(over.stdout).toContain("ESTOUROU  /day/1: JS inicial");
    expect(cli(fakeBuild({ "a.js": 20 * KB })).status).toBe(0);
  });
});

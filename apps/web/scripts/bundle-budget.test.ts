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

/**
 * A fake .next with the prerendered /day/1 loading the given chunks (random bytes: neither brotli nor gzip can shrink
 * them). Chunks named `framework-*` are the build's root main files (next, react, react-dom).
 */
function fakeBuild(chunks: Record<string, number>): string {
  const nextDir = mkdtempSync(path.join(work, "next-"));
  mkdirSync(path.join(nextDir, "static/chunks"), { recursive: true });
  mkdirSync(path.join(nextDir, "server/app/day"), { recursive: true });
  for (const [name, size] of Object.entries(chunks)) writeFileSync(path.join(nextDir, "static/chunks", name), randomBytes(size));
  writeFileSync(path.join(nextDir, "static/chunks/polyfill.js"), randomBytes(400 * KB));
  const scripts = Object.keys(chunks).map((name) => `<script src="/_next/static/chunks/${name}" async=""></script>`);
  const html = `<html><head>${scripts.join("")}<script src="/_next/static/chunks/polyfill.js" noModule=""></script></head><body></body></html>`;
  writeFileSync(path.join(nextDir, "server/app/day/1.html"), html);
  const rootMainFiles = Object.keys(chunks)
    .filter((name) => name.startsWith("framework-"))
    .map((name) => `static/chunks/${name}`);
  writeFileSync(path.join(nextDir, "build-manifest.json"), JSON.stringify({ rootMainFiles }));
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
    expect(BUDGET.routes.find((r) => r.route === "/day/1")).toMatchObject({ initialJsBytes: 150 * KB, firstVisitBytes: 500 * KB, ownJsBytes: 40 * KB });
    expect(BUDGET.packBytes).toBe(100 * KB);
    expect(BUDGET.lazy).toEqual([{ name: "Moldura", entry: "lib/screens/boss/boss-player.tsx", maxBytes: 15 * KB }]);
  });

  it("passes within budget; the Moldura (the Guardião player) is measured", async () => {
    const measurements = await measureBudget({ nextDir: fakeBuild({ "framework-a.js": 90 * KB, "b.js": 30 * KB }), packsDir: noPacks });
    expect(overBudget(measurements)).toEqual([]);
    const frame = measurements.find((m) => m.label.startsWith("Moldura"));
    expect(frame?.pending).toBeUndefined();
    expect(frame?.bytes).toBeGreaterThan(0);
  });

  it("fails with a fixture bundle above 150 KB brotli, and reports gzip without failing for it", async () => {
    const measurements = await measureBudget({ nextDir: fakeBuild({ "framework-a.js": 130 * KB, "b.js": 30 * KB }), packsDir: noPacks });
    expect(overBudget(measurements).map((m) => `${m.label} ${m.encoding}`)).toEqual(["/day/1: JS inicial (2 arquivos) brotli"]);
    const gzip = measurements.find((m) => m.encoding === "gzip" && m.label === "/day/1: JS inicial (2 arquivos)");
    expect(gzip?.maxBytes).toBeNull();
    expect(gzip?.bytes).toBeGreaterThan(150 * KB);
  });

  it("fails with the app's own code above 40 KB gzip, even when the total fits", async () => {
    const measurements = await measureBudget({ nextDir: fakeBuild({ "framework-a.js": 60 * KB, "b.js": 41 * KB }), packsDir: noPacks });
    expect(overBudget(measurements).map((m) => m.label)).toEqual(["/day/1: código próprio (1 arquivos, sem next, react e react-dom)"]);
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
    const over = cli(fakeBuild({ "framework-a.js": 151 * KB }));
    expect(over.status).toBe(1);
    expect(over.stdout).toContain("ESTOUROU  /day/1: JS inicial");
    expect(cli(fakeBuild({ "framework-a.js": 20 * KB })).status).toBe(0);
  });
});

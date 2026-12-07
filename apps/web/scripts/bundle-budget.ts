/**
 * Bundle budget of RNF-01 (E17, anticipated in J4 by Revisão 3). Measured after `next build`, without new
 * dependencies: the prerendered HTML of each route lists the JS and CSS the browser loads first; each file is
 * compressed here and summed. Revisão 3.1 §10: the initial JS and the first visit are measured in brotli, the
 * encoding production serves; the gzip number is reported without failing; the app's own code (initial JS outside
 * the framework root chunks of `build-manifest.json`) has its own guard in gzip. Lazy entries (code loaded by `import()`, like the Moldura) are bundled
 * alone with esbuild, React and Next left out, and gzipped the same way.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { brotliCompressSync, constants, gzipSync } from "node:zlib";
import { build } from "esbuild";

const KB = 1024;
const APP_ROOT = path.resolve(import.meta.dirname, "..");

export interface RouteBudget {
  readonly route: string;
  /** Prerendered HTML under .next/server/app/. */
  readonly html: string;
  /** JS the HTML loads (module scripts; `noModule` polyfills excluded), brotli. */
  readonly initialJsBytes: number;
  /** HTML + JS + CSS of the first visit, brotli. */
  readonly firstVisitBytes: number;
  /** Initial JS outside `next`, `react` and `react-dom` (the root main chunks of the build), gzip. */
  readonly ownJsBytes: number;
}

export interface LazyBudget {
  readonly name: string;
  /** Entry module, relative to apps/web. While it does not exist the budget is pending, not failing. */
  readonly entry: string;
  readonly maxBytes: number;
}

export interface Budget {
  readonly routes: readonly RouteBudget[];
  /** One Day pack without audio (public/packs/*.json, manifest excluded), gzip. */
  readonly packBytes: number;
  readonly lazy: readonly LazyBudget[];
}

/**
 * The numbers. Source: RNF-01 as rewritten by Revisão 3.1 §10 (JS inicial ≤ 150 KB brotli; primeira visita ≤ 500 KB
 * brotli; código próprio ≤ 40 KB gzip), n-especificacao-implementacao.md §5 RNF-01 (pack de um Dia sem áudio
 * ≤ 100 KB) and Revisão 3 RNF-01 (JS da Moldura ≤ 15 KB gzip, por `import()`). All are [H]: recalibrate in phase 0
 * and with the real art (J12), changing this object and the ADR stack.md. The real gate is LCP and INP on an entry
 * Android (E17).
 */
export const BUDGET: Budget = {
  routes: [{ route: "/day/1", html: "day/1.html", initialJsBytes: 150 * KB, firstVisitBytes: 500 * KB, ownJsBytes: 40 * KB }],
  packBytes: 100 * KB,
  lazy: [{ name: "Moldura", entry: "lib/screens/boss/boss-player.tsx", maxBytes: 15 * KB }],
};

export type Encoding = "brotli" | "gzip";

export interface Measurement {
  readonly label: string;
  readonly bytes: number | null;
  /** Null: reported only, never fails (the gzip number of the initial JS, Revisão 3.1 §10). */
  readonly maxBytes: number | null;
  readonly encoding: Encoding;
  /** Why there is nothing to measure yet (bytes is null). */
  readonly pending?: string;
}

const gzipBytes = (data: Buffer | string) => gzipSync(data, { level: 9 }).length;

/** Highest brotli quality, as for static assets compressed at build time [V: confirm the level the platform serves]. */
const BROTLI_QUALITY = 11;
const brotliBytes = (data: Buffer | string) => brotliCompressSync(data, { params: { [constants.BROTLI_PARAM_QUALITY]: BROTLI_QUALITY } }).length;

/** Framework chunks every route loads first (Next runtime, React, React DOM): `rootMainFiles` of the build. */
function frameworkChunks(nextDir: string): Set<string> {
  const manifestPath = path.join(nextDir, "build-manifest.json");
  if (!existsSync(manifestPath)) throw new Error(`${path.relative(APP_ROOT, manifestPath)} não existe. Rode pnpm build antes.`);
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as { rootMainFiles?: string[] };
  return new Set((manifest.rootMainFiles ?? []).map((file) => `/_next/${file}`));
}

/** Asset URLs (/_next/...) of the module scripts and stylesheets a prerendered page loads. */
export function initialAssets(html: string): { js: string[]; css: string[] } {
  const tags = (pattern: RegExp) => [...html.matchAll(pattern)].map((match) => match[0]);
  const attr = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]+)"`).exec(tag)?.[1];
  const js = tags(/<script\b[^>]*>/g)
    .filter((tag) => !/\snoModule\b/i.test(tag))
    .map((tag) => attr(tag, "src"))
    .filter((src): src is string => src?.startsWith("/_next/") === true);
  const css = tags(/<link\b[^>]*>/g)
    .filter((tag) => /\srel="stylesheet"/.test(tag))
    .map((tag) => attr(tag, "href"))
    .filter((href): href is string => href?.startsWith("/_next/") === true);
  return { js: [...new Set(js)], css: [...new Set(css)] };
}

function measureRoute(nextDir: string, budget: RouteBudget): Measurement[] {
  const htmlPath = path.join(nextDir, "server/app", budget.html);
  if (!existsSync(htmlPath)) throw new Error(`${budget.route}: ${path.relative(APP_ROOT, htmlPath)} não existe. Rode pnpm build antes.`);
  const html = readFileSync(htmlPath, "utf8");
  const { js, css } = initialAssets(html);
  const framework = frameworkChunks(nextDir);
  const file = (url: string) => readFileSync(path.join(nextDir, url.slice("/_next/".length)));
  const sum = (urls: readonly string[], measure: (data: Buffer) => number) => urls.reduce((total, url) => total + measure(file(url)), 0);
  const jsBrotli = sum(js, brotliBytes);
  const own = js.filter((url) => !framework.has(url));
  return [
    { label: `${budget.route}: JS inicial (${js.length} arquivos)`, bytes: jsBrotli, maxBytes: budget.initialJsBytes, encoding: "brotli" },
    { label: `${budget.route}: JS inicial (${js.length} arquivos)`, bytes: sum(js, gzipBytes), maxBytes: null, encoding: "gzip" },
    { label: `${budget.route}: código próprio (${own.length} arquivos, sem next, react e react-dom)`, bytes: sum(own, gzipBytes), maxBytes: budget.ownJsBytes, encoding: "gzip" },
    {
      label: `${budget.route}: primeira visita (HTML + JS + CSS)`,
      bytes: brotliBytes(html) + jsBrotli + sum(css, brotliBytes),
      maxBytes: budget.firstVisitBytes,
      encoding: "brotli",
    },
  ];
}

function measurePacks(packsDir: string, maxBytes: number): Measurement[] {
  const packs = existsSync(packsDir) ? readdirSync(packsDir).filter((f) => f.endsWith(".json") && f !== "manifest.json") : [];
  if (packs.length === 0) return [{ label: "pack de um Dia", bytes: null, maxBytes, encoding: "gzip", pending: "nenhum pack publicado neste build" }];
  return packs.sort().map((file) => ({ label: `pack ${file}`, bytes: gzipBytes(readFileSync(path.join(packsDir, file))), maxBytes, encoding: "gzip" as const }));
}

async function measureLazy(appRoot: string, budget: LazyBudget): Promise<Measurement> {
  const label = `${budget.name} (${budget.entry}, por import())`;
  const entry = path.join(appRoot, budget.entry);
  if (!existsSync(entry)) return { label, bytes: null, maxBytes: budget.maxBytes, encoding: "gzip", pending: "a entrada ainda não existe" };
  const result = await build({
    entryPoints: [entry],
    absWorkingDir: appRoot,
    bundle: true,
    minify: true,
    write: false,
    format: "esm",
    platform: "browser",
    jsx: "automatic",
    define: { "process.env.NODE_ENV": '"production"' },
    // Shared with every route (framework chunks); the budget is the Moldura's own code.
    external: ["react", "react/*", "react-dom", "react-dom/*", "next", "next/*"],
    // The budget is JavaScript: a stylesheet the entry imports (lesson.css) is CSS, measured with the first visit.
    loader: { ".css": "empty" },
    logLevel: "silent",
  });
  const bytes = result.outputFiles.reduce((sum, file) => sum + gzipBytes(Buffer.from(file.contents)), 0);
  return { label, bytes, maxBytes: budget.maxBytes, encoding: "gzip" };
}

/** Measures every budget. `nextDir` is the .next folder of the build; `packsDir`, the published packs. */
export async function measureBudget(options: {
  readonly nextDir: string;
  readonly packsDir: string;
  readonly appRoot?: string;
  readonly budget?: Budget;
}): Promise<Measurement[]> {
  const budget = options.budget ?? BUDGET;
  const appRoot = options.appRoot ?? APP_ROOT;
  return [
    ...budget.routes.flatMap((route) => measureRoute(options.nextDir, route)),
    ...measurePacks(options.packsDir, budget.packBytes),
    ...(await Promise.all(budget.lazy.map((lazy) => measureLazy(appRoot, lazy)))),
  ];
}

export const overBudget = (measurements: readonly Measurement[]) =>
  measurements.filter((m) => m.bytes !== null && m.maxBytes !== null && m.bytes > m.maxBytes);

const kb = (bytes: number) => `${(bytes / KB).toFixed(1)} KB`;

/** One line per measurement, in Portuguese. */
export function formatMeasurement(m: Measurement): string {
  if (m.bytes === null) return `pendente  ${m.label}: limite ${kb(m.maxBytes ?? 0)} ${m.encoding} (${m.pending})`;
  if (m.maxBytes === null) return `info      ${m.label}: ${kb(m.bytes)} ${m.encoding} (só informa, não falha)`;
  const status = m.bytes > m.maxBytes ? "ESTOUROU" : "ok      ";
  return `${status}  ${m.label}: ${kb(m.bytes)} de ${kb(m.maxBytes)} ${m.encoding}`;
}

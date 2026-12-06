/**
 * File I/O shared by the content scripts. The rules live in @evolum/content; scripts only read and write files.
 * Run with Node 24 (native TypeScript): `node scripts/content-check.ts`.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { formatIssue, type ContentModel, type Issue } from "@evolum/content/domain";
import type { TextFile } from "@evolum/content";

export const REPO_ROOT = path.resolve(import.meta.dirname, "..");

const SKIP = new Set(["node_modules", ".next", ".turbo", "dist", "coverage", "test-results", "playwright-report", "public"]);

/** Files under `dir` (relative to the repository root), recursively, as repository-relative paths. */
export function listFiles(dir: string, skip: Set<string> = SKIP): string[] {
  const abs = path.join(REPO_ROOT, dir);
  if (!existsSync(abs)) return [];
  return readdirSync(abs)
    .sort()
    .flatMap((entry) => {
      if (skip.has(entry) || entry === ".gitkeep" || entry === ".DS_Store") return [];
      const rel = path.posix.join(dir, entry);
      return statSync(path.join(REPO_ROOT, rel)).isDirectory() ? listFiles(rel, skip) : [rel];
    });
}

export function readText(rel: string): TextFile {
  return { path: rel, text: readFileSync(path.join(REPO_ROOT, rel), "utf8") };
}

/** Every file of content/ (README files are documentation, not content). */
export function readContent(): TextFile[] {
  return listFiles("content", new Set(["README.md"])).map(readText);
}

/** Interface sources the term lint reads (RN-58a). */
export function readUi(): TextFile[] {
  return [...listFiles("apps/web"), ...listFiles("packages/ui")].filter((file) => /\.(tsx|jsx|ts|js|json)$/.test(file)).map(readText);
}

/** Local date in São Paulo, YYYY-MM-DD. CONTENT_TODAY overrides it (tests, reproducible runs). */
export function today(): string {
  if (process.env.CONTENT_TODAY) return process.env.CONTENT_TODAY;
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
}

/**
 * RF-23 CA2: true when this change touches content/. CI sets CONTENT_CHANGED from the diff; locally the strict
 * answer (true) is the default.
 */
export function contentChanged(argv: readonly string[]): boolean {
  const flag = argv.find((arg) => arg.startsWith("--content-changed="));
  const value = flag?.split("=")[1] ?? process.env.CONTENT_CHANGED ?? "true";
  return value !== "false";
}

/** Prints issues (errors first) and returns true when there is at least one error. */
export function report(issues: readonly Issue[]): boolean {
  const errors = issues.filter((issue) => issue.level === "error");
  const warnings = issues.filter((issue) => issue.level === "warning");
  for (const issue of [...errors, ...warnings]) (issue.level === "error" ? console.error : console.warn)(formatIssue(issue));
  console.log(`${errors.length} erro(s), ${warnings.length} aviso(s).`);
  return errors.length > 0;
}

/** A block a Reviewer signs: where it lives and its fields (status, review_domains, reviews...). */
export interface SignedBlock {
  readonly file: string;
  readonly label: string;
  readonly value: { readonly status: string; readonly review_domains: readonly string[] };
}

/** Every signable block of the model (Days, Missions, optional blocks, Circles, Templates, care blocks). */
export function signedBlocks(model: ContentModel): SignedBlock[] {
  const at = (file: string, value: SignedBlock["value"], label = file): SignedBlock => ({ file, label, value });
  return [
    ...model.days.map((d) => at(d.file, d.value)),
    ...[...model.missions.values()].map((m) => at(m.file, m.value)),
    ...[...model.optionalBlocks.values()].map((b) => at(b.file, b.value.block)),
    ...[...model.circles.values()].map((c) => at(c.file, c.value)),
    ...[...model.templates.values()].map((t) => at(t.file, t.value, `${t.file} (${t.value.code}@${t.value.version})`)),
    ...(model.flags ? [at(model.flags.file, model.flags.value)] : []),
    ...(model.forgiveness ? [at(model.forgiveness.file, model.forgiveness.value)] : []),
  ];
}

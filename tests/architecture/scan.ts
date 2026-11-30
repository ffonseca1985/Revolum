import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const REPO_ROOT = path.resolve(import.meta.dirname, "../..");

const SKIP_DIRS = new Set(["node_modules", ".next", ".turbo", "dist", "coverage", "fixtures", "__fixtures__", "test-results", "playwright-report"]);
const TEST_FILE = /\.(test|spec)\.[cm]?[jt]sx?$/;

/** Files under `dir` (relative to the repo root), skipping tests and fixtures. A missing folder yields []. */
export function listFiles(dir: string, pattern: RegExp): string[] {
  const abs = path.join(REPO_ROOT, dir);
  if (!existsSync(abs)) return [];
  const out: string[] = [];
  for (const entry of readdirSync(abs)) {
    if (SKIP_DIRS.has(entry)) continue;
    const rel = path.join(dir, entry);
    if (statSync(path.join(REPO_ROOT, rel)).isDirectory()) out.push(...listFiles(rel, pattern));
    else if (pattern.test(entry) && !TEST_FILE.test(entry)) out.push(rel);
  }
  return out;
}

/** Folders under `dir` (relative to the repo root), recursively. */
export function listDirs(dir: string): string[] {
  const abs = path.join(REPO_ROOT, dir);
  if (!existsSync(abs)) return [];
  const out: string[] = [];
  for (const entry of readdirSync(abs)) {
    if (SKIP_DIRS.has(entry)) continue;
    const rel = path.join(dir, entry);
    if (statSync(path.join(REPO_ROOT, rel)).isDirectory()) out.push(rel, ...listDirs(rel));
  }
  return out;
}

/** Workspace package folders (packages/<name>). */
export function listPackages(): string[] {
  const abs = path.join(REPO_ROOT, "packages");
  return readdirSync(abs)
    .filter((entry) => existsSync(path.join(abs, entry, "package.json")))
    .map((entry) => path.join("packages", entry));
}

export function read(rel: string): string {
  return readFileSync(path.join(REPO_ROOT, rel), "utf8");
}

/**
 * App Router segment name without group, dynamic, catch-all, parallel or interception syntax.
 * "(learn)" -> "learn", "[n]" -> "n", "[...all]" -> "all", "@modal" -> "modal". Private folder "_x" -> null.
 */
export function routeSegmentName(dirName: string): string | null {
  if (dirName.startsWith("_")) return null;
  return dirName.replace(/^\((\.{1,3})\)/, "").replace(/[()[\].@]/g, "") || null;
}

/** Strips JS/TS and SQL comments (close enough for a name scan). */
function stripComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/(^|[^:"'`])\/\/.*$/gm, "$1")
    .replace(/--.*$/gm, "");
}

/** Identifiers and string contents of a source file, without comments. */
export function identifiersAndStrings(source: string): string[] {
  return stripComments(source).match(/[A-Za-z_$][\w$-]*/g) ?? [];
}

/**
 * Table, column, type and schema names in a database schema file.
 * - Drizzle (TS): string literals and object keys (`key:`), where tables and columns live.
 * - SQL: names after CREATE/ALTER (TABLE|VIEW|TYPE|SCHEMA|INDEX|COLUMN) and the first word of each column line.
 */
export function schemaNames(file: string, source: string): string[] {
  const code = stripComments(source);
  if (file.endsWith(".sql")) {
    const names: string[] = [];
    for (const m of code.matchAll(/\b(?:TABLE|VIEW|TYPE|SCHEMA|INDEX|COLUMN)\s+(?:IF\s+(?:NOT\s+)?EXISTS\s+)?("?[\w.]+"?)/gi)) {
      names.push(...m[1]!.replace(/"/g, "").split("."));
    }
    for (const m of code.matchAll(/^\s*"?([a-z_]\w*)"?\s+[a-z]/gim)) names.push(m[1]!);
    return names;
  }
  const strings = [...code.matchAll(/(["'`])([A-Za-z_][\w.-]*)\1/g)].map((m) => m[2]!);
  const keys = [...code.matchAll(/([A-Za-z_$][\w$]*)\s*:/g)].map((m) => m[1]!);
  return [...strings, ...keys];
}

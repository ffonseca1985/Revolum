/**
 * Test support: builds content trees from the repository's content/ plus the synthetic fixtures under
 * packages/content/fixtures, signs blocks with synthetic Reviewers and applies one fixture at a time.
 * Used only by tests.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { blockHash } from "./domain/hash.ts";
import { checkContent, type CheckResult } from "./domain/check.ts";
import type { UiSourceFile } from "./domain/model.ts";

const PACKAGE_ROOT = path.resolve(import.meta.dirname, "..");
const REPO_ROOT = path.resolve(PACKAGE_ROOT, "../..");
const FIXTURES = path.join(PACKAGE_ROOT, "fixtures");

/** Path → parsed data. */
export type Tree = Map<string, unknown>;

function walkFiles(abs: string, rel: string): string[] {
  if (!existsSync(abs)) return [];
  return readdirSync(abs).flatMap((entry) => {
    const childAbs = path.join(abs, entry);
    const childRel = path.posix.join(rel, entry);
    return statSync(childAbs).isDirectory() ? walkFiles(childAbs, childRel) : /\.(ya?ml|json)$/.test(entry) ? [childRel] : [];
  });
}

function parseFile(abs: string): unknown {
  const text = readFileSync(abs, "utf8");
  return abs.endsWith(".json") ? (JSON.parse(text) as unknown) : (parse(text) as unknown);
}

/** content/ of the repository, parsed. */
export function repoTree(): Tree {
  return new Map(walkFiles(path.join(REPO_ROOT, "content"), "content").map((rel) => [rel, parseFile(path.join(REPO_ROOT, rel))]));
}

type Competencies = { competencies: { code: string }[] };

/** Repository competencies plus the fixture ones (fixture wins on the same code): a new Trilha in content/ keeps its codes. */
function mergeCompetencies(repo: Competencies | undefined, fixture: Competencies): Competencies {
  const byCode = new Map((repo?.competencies ?? []).map((c) => [c.code, c]));
  for (const c of fixture.competencies) byCode.set(c.code, c);
  return { ...repo, ...fixture, competencies: [...byCode.values()] };
}

/** Repository content with the synthetic base fixtures on top (more Days, Reviewers, competencies, lock.json). */
function baseTree(): Tree {
  const tree = repoTree();
  const base = path.join(FIXTURES, "base");
  for (const rel of walkFiles(path.join(base, "content"), "content")) {
    const data = parseFile(path.join(base, rel));
    tree.set(rel, rel === "content/competencies.yaml" ? mergeCompetencies(tree.get(rel) as Competencies | undefined, data as Competencies) : data);
  }
  return tree;
}

const REVIEWER_BY_DOMAIN: Record<string, string> = {
  math_education: "rev-math",
  finance: "rev-finance",
  mental_health: "rev-psi",
  biblical_evangelical: "rev-evg",
  jewish: "rev-jud",
  plain_language: "rev-ls",
  history: "rev-hist",
  business_law: "rev-law",
};

const SIGNED_FILE = /^content\/(days|missions|stories|practices|close-day|jewish\/blocks|circles|treasures|guides)\/|^content\/care\/(flags|forgiveness)\.yaml$/;

function sign(block: Record<string, unknown>, hash?: string): void {
  block.status = "published";
  block.reviews = [];
  const real = blockHash(block);
  block.reviews = ((block.review_domains as string[]) ?? []).map((domain) => ({
    domain,
    reviewer: REVIEWER_BY_DOMAIN[domain] ?? "desconhecido",
    name: `Revisor ${domain} (teste)`,
    reviewed_at: "2026-12-01",
    block_hash: hash ?? real,
  }));
}

/** Marks every block published and signs it, except files in `unsigned`; `stale` files get a wrong hash. */
function signAll(tree: Tree, options: { unsigned?: readonly string[]; stale?: readonly string[] } = {}): Tree {
  const wrong = "0".repeat(64);
  for (const [file, data] of tree) {
    if (options.unsigned?.includes(file)) continue;
    const hash = options.stale?.includes(file) ? wrong : undefined;
    if (SIGNED_FILE.test(file)) sign(data as Record<string, unknown>, hash);
    if (file === "content/templates/meta.yaml") for (const entry of (data as { templates: Record<string, unknown>[] }).templates) sign(entry, hash);
  }
  return tree;
}

function setPath(target: unknown, dotted: string, value: unknown, remove = false): void {
  const keys = dotted.split(".");
  let node = target as Record<string, unknown>;
  for (const key of keys.slice(0, -1)) {
    if (node[key] === undefined) node[key] = /^\d+$/.test(keys[keys.indexOf(key) + 1] ?? "") ? [] : {};
    node = node[key] as Record<string, unknown>;
  }
  const last = keys.at(-1)!;
  if (remove) {
    if (Array.isArray(node)) node.splice(Number(last), 1);
    else delete node[last];
  } else node[last] = value;
}

/** One fixture file (fixtures/invalid/*.yaml or fixtures/valid/*.yaml). */
export interface Fixture {
  readonly name: string;
  readonly rule: string;
  readonly description: string;
  /** Pattern the error message must match (invalid fixtures). */
  readonly message?: string;
  readonly files?: Record<string, unknown>;
  readonly remove?: string[];
  readonly patches?: { file: string; set?: Record<string, unknown>; unset?: string[] }[];
  readonly unsigned?: string[];
  readonly stale_hash?: string[];
  readonly ui?: Record<string, string>;
  readonly content_changed?: boolean;
  readonly today?: string;
}

export function loadFixtures(kind: "invalid" | "valid"): Fixture[] {
  const dir = path.join(FIXTURES, kind);
  return readdirSync(dir)
    .filter((f) => f.endsWith(".yaml"))
    .sort()
    .map((f) => ({ name: f, ...(parse(readFileSync(path.join(dir, f), "utf8")) as Omit<Fixture, "name">) }));
}

const clone = <T>(value: T): T => structuredClone(value);

/** Base tree + fixture changes, then signatures. */
export function fixtureTree(fixture: Partial<Fixture>): Tree {
  const tree = new Map([...baseTree()].map(([k, v]) => [k, clone(v)]));
  for (const file of fixture.remove ?? []) tree.delete(file);
  for (const [file, data] of Object.entries(fixture.files ?? {})) tree.set(file, typeof data === "string" ? parse(data) : clone(data));
  for (const patch of fixture.patches ?? []) {
    const data = tree.get(patch.file);
    if (data === undefined) throw new Error(`fixture patch: ${patch.file} não existe`);
    for (const [key, value] of Object.entries(patch.set ?? {})) setPath(data, key, clone(value));
    for (const key of patch.unset ?? []) setPath(data, key, undefined, true);
  }
  signAll(tree, { unsigned: fixture.unsigned ?? [], stale: fixture.stale_hash ?? [] });
  // "@hash:<file>" stands for the block_hash of that file (term exceptions, approvals evidence).
  const resolve = (node: unknown): unknown => {
    if (typeof node === "string" && node.startsWith("@hash:")) return blockHash(tree.get(node.slice(6)));
    if (Array.isArray(node)) return node.map(resolve);
    if (node !== null && typeof node === "object") return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, resolve(v)]));
    return node;
  };
  for (const [file, data] of tree) tree.set(file, resolve(data));
  return tree;
}

export function runTree(tree: Tree, options: { ui?: UiSourceFile[]; today?: string; contentChanged?: boolean } = {}): CheckResult {
  return checkContent({
    files: [...tree].map(([p, data]) => ({ path: p, data })),
    ui: options.ui ?? [],
    today: options.today ?? "2026-12-06",
    contentChanged: options.contentChanged ?? true,
  });
}

export function runFixture(fixture: Fixture): CheckResult {
  const ui = Object.entries(fixture.ui ?? {}).map(([p, text]) => ({ path: p, text }));
  return runTree(fixtureTree(fixture), {
    ui,
    ...(fixture.today ? { today: fixture.today } : {}),
    ...(fixture.content_changed !== undefined ? { contentChanged: fixture.content_changed } : {}),
  });
}

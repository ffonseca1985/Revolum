import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { listDirs } from "./scan.ts";

const REPO_ROOT = path.resolve(import.meta.dirname, "../..");
const XP_TABLES = ["reward_grant", "ledger_entry", "xp_balance", "daily_xp"] as const;
/** The Drizzle identifiers of the same tables (packages/economy/src/infra/schema.ts). */
const XP_TABLE_IDENTIFIERS = ["rewardGrant", "ledgerEntry", "xpBalance", "dailyXp"] as const;
const ALLOWED = [
  /^packages\/economy\/src\/infra\//,
  /^packages\/db\/migrations\//,
  // The role grants that keep the frozen ledger append-only (I16): protection, not a reader.
  /^packages\/db\/roles\.sql$/,
  // PENDING (outside J2's scope): the development seed still inserts the 10 XP of Day 1. RN-135 item 2 asks for no
  // XP row outside tests; delete that block of seed.sql in the next packages/db change, then this line.
  /^packages\/db\/seed\.sql$/,
];
const SKIP_DIRS = new Set(["node_modules", ".next", ".turbo", "dist", "coverage", "test-results", "playwright-report"]);
const CODE_FILE = /\.(c|m)?[jt]sx?$|\.sql$|\.json$|\.ya?ml$/;

/** Every code file under `dir`, tests included: a test elsewhere that writes XP is a reader too. */
function codeFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(path.join(REPO_ROOT, dir), { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...codeFiles(rel));
    else if (CODE_FILE.test(entry.name)) out.push(rel);
  }
  return out;
}

/** I48 and RN-135 items 2 and 3: nothing outside the frozen economy infra and the migrations names an XP table. */
describe("I48: the four XP tables have no reader and no writer", () => {
  const pattern = new RegExp(`\\b(${[...XP_TABLES, ...XP_TABLE_IDENTIFIERS].join("|")})\\b`);

  it("no file of apps, packages or scripts names them outside packages/economy/src/infra and packages/db/migrations", () => {
    const files = ["apps", "packages", "scripts"].flatMap(codeFiles);
    expect(files.length).toBeGreaterThan(50);
    const violations = files
      .filter((file) => !ALLOWED.some((allowed) => allowed.test(file)))
      .filter((file) => pattern.test(readFileSync(path.join(REPO_ROOT, file), "utf8")));
    expect(violations).toEqual([]);
  });

  it("no migration creates a view over them (insights, panels and reports never read XP)", () => {
    const migrations = codeFiles("packages/db/migrations").filter((file) => file.endsWith(".sql"));
    const views = migrations.flatMap((file) =>
      (readFileSync(path.join(REPO_ROOT, file), "utf8").match(/CREATE\s+(OR\s+REPLACE\s+)?(MATERIALIZED\s+)?VIEW[\s\S]*?;/gi) ?? [])
        .filter((view) => pattern.test(view))
        .map(() => file),
    );
    expect(views).toEqual([]);
  });

  it("there is no reconciliation cron route (RN-10 is not built)", () => {
    expect(listDirs("apps").filter((dir) => /(^|\/)(cron|reconcile)(\/|$)/.test(dir))).toEqual([]);
  });
});

/**
 * §9.1 rule 10 (`xp-frozen` in .dependency-cruiser.cjs): fixtures built in a temporary folder with the repo's
 * real configuration. The rule must fail on a direct import, on an import through a re-exporting index, and on
 * another domain importing the XP schema; it must pass on an economy module that does not reach rewards.ts.
 */
describe("§9.1 rule 10: dependency-cruiser rejects any path from apps/web to rewards.ts", () => {
  let root = "";
  const write = (rel: string, source: string) => {
    mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    writeFileSync(path.join(root, rel), source);
  };

  beforeAll(() => {
    root = mkdtempSync(path.join(tmpdir(), "evolum-xp-frozen-"));
    write("packages/economy/src/domain/rewards.ts", "export function applyReward(): number {\n  return 10;\n}\n");
    write("packages/economy/src/domain/rewards.test.ts", 'import { applyReward } from "./rewards.ts";\nexport const ok = applyReward();\n');
    write("packages/economy/src/domain/old-index.ts", 'export { applyReward } from "./rewards.ts";\n');
    write("packages/economy/src/domain/tree.ts", "export const projectTree = (): string => \"tree\";\n");
    write("packages/economy/src/infra/schema.ts", "export const rewardGrant = {};\n");
    write("apps/web/lib/direct.ts", 'import { applyReward } from "../../../packages/economy/src/domain/rewards.ts";\nexport const xp = applyReward();\n');
    write("apps/web/lib/via-index.ts", 'import { applyReward } from "../../../packages/economy/src/domain/old-index.ts";\nexport const xp = applyReward();\n');
    write("apps/web/lib/tree-only.ts", 'import { projectTree } from "../../../packages/economy/src/domain/tree.ts";\nexport const tree = projectTree();\n');
    write("packages/insights/src/infra/xp-view.ts", 'import { rewardGrant } from "../../../economy/src/infra/schema.ts";\nexport const view = rewardGrant;\n');
  });

  afterAll(() => rmSync(root, { recursive: true, force: true }));

  it("flags the three violations and nothing else", () => {
    const bin = path.join(REPO_ROOT, "node_modules/.bin/depcruise");
    const run = spawnSync(bin, ["apps", "packages", "--config", path.join(REPO_ROOT, ".dependency-cruiser.cjs"), "--output-type", "json"], {
      cwd: root,
      encoding: "utf8",
    });
    const result = JSON.parse(run.stdout) as { summary: { violations: { from: string; rule: { name: string } }[] } };
    const xp = result.summary.violations.filter((v) => v.rule.name === "xp-frozen").map((v) => v.from);
    expect([...new Set(xp)].sort()).toEqual(["apps/web/lib/direct.ts", "apps/web/lib/via-index.ts", "packages/insights/src/infra/xp-view.ts"]);
  });
});

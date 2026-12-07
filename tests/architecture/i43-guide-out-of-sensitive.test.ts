import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const REPO_ROOT = path.resolve(import.meta.dirname, "../..");
const SCREENS = "apps/web/lib/screens";

/**
 * §8.5 rule 12 (MJ-5), I43 and RN-122 (`guide-out-of-sensitive` in .dependency-cruiser.cjs): fixtures in a temporary
 * folder with the repo's real configuration. Every I43 screen that imports a Guia component fails, directly or through
 * another module; the rule is per file, so the rest of day/ and the lesson player may import it.
 */
describe("§8.5 rule 12: no Guia component on the I43 screens", () => {
  let root = "";
  const write = (rel: string, source: string) => {
    mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    writeFileSync(path.join(root, rel), source);
  };
  const importGuide = (from: string) => `import { GuideBalloon } from "${path.posix.relative(path.posix.dirname(from), `${SCREENS}/guide/guide-balloon.ts`)}";\nexport const x = GuideBalloon;\n`;

  const forbidden = [
    `${SCREENS}/help/help-screen.ts`,
    `${SCREENS}/check-in/check-in.ts`,
    `${SCREENS}/practice/practice.ts`,
    `${SCREENS}/day/story-view.tsx`,
    `${SCREENS}/forgiveness/forgiveness.ts`,
    `${SCREENS}/sefirot-map/sefirot-map.ts`,
    `${SCREENS}/tree-origin/tree-origin.ts`,
  ];

  beforeAll(() => {
    root = mkdtempSync(path.join(tmpdir(), "evolum-guide-rule-"));
    write(`${SCREENS}/guide/guide-balloon.ts`, "export const GuideBalloon = (): string => \"balão\";\n");
    for (const file of forbidden) write(file, importGuide(file));
    // Indirect: help imports a helper that imports the Guia.
    write(`${SCREENS}/help/helper-user.ts`, 'import { y } from "../shared/helper.ts";\nexport const z = y;\n');
    write(`${SCREENS}/shared/helper.ts`, `import { GuideBalloon } from "../guide/guide-balloon.ts";\nexport const y = GuideBalloon;\n`);
    // Allowed: the rest of day/ and the lesson player.
    write(`${SCREENS}/day/day-screen.ts`, importGuide(`${SCREENS}/day/day-screen.ts`));
    write(`${SCREENS}/lesson/lesson-player.ts`, importGuide(`${SCREENS}/lesson/lesson-player.ts`));
  });

  afterAll(() => rmSync(root, { recursive: true, force: true }));

  it("flags each I43 screen, the indirect import too, and nothing else", () => {
    const bin = path.join(REPO_ROOT, "node_modules/.bin/depcruise");
    const run = spawnSync(bin, ["apps", "--config", path.join(REPO_ROOT, ".dependency-cruiser.cjs"), "--output-type", "json"], { cwd: root, encoding: "utf8" });
    const result = JSON.parse(run.stdout) as { summary: { violations: { from: string; rule: { name: string } }[] } };
    const flagged = result.summary.violations.filter((v) => v.rule.name === "guide-out-of-sensitive").map((v) => v.from);
    expect([...new Set(flagged)].sort()).toEqual([...forbidden, `${SCREENS}/help/helper-user.ts`].sort());
  });
});

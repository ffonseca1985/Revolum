import { spawnSync } from "node:child_process";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ANIMATION_ENGINE_PACKAGES, STREET_3D_MANIFEST, STREET_3D_PACKAGE, isForbiddenPackage } from "@evolum/eslint-config/restrictions";
import { listFiles, read } from "./scan.ts";

const REPO_ROOT = path.resolve(import.meta.dirname, "../..");
const FIXTURES = "tests/architecture/fixtures/forbidden-imports";

/** Runs dependency-cruiser with the repository config over one fixture; returns its forbidden-package targets. */
function forbiddenImports(fixture: string): string[] {
  const result = spawnSync(
    process.execPath,
    [path.join(REPO_ROOT, "node_modules/dependency-cruiser/bin/dependency-cruiser.mjs"), `${FIXTURES}/${fixture}`, "--config", ".dependency-cruiser.cjs", "--output-type", "json"],
    { cwd: REPO_ROOT, encoding: "utf8" },
  );
  const { summary } = JSON.parse(result.stdout) as { summary: { violations: { rule: { name: string }; to: string }[] } };
  return summary.violations.filter((v) => v.rule.name === "forbidden-package").map((v) => v.to).sort();
}

/** I15, §8.1 and §9.1 rule 14 (Revisão 3): no package.json declares an LLM SDK, an excluded library, an animation library or Sentry replay. */
describe("forbidden dependencies", () => {
  it("no workspace package.json declares one", () => {
    const manifests = ["package.json", ...listFiles("apps", /^package\.json$/), ...listFiles("packages", /^package\.json$/)];
    expect(manifests.length).toBeGreaterThan(8);
    const violations = manifests.flatMap((file) => {
      const pkg = JSON.parse(read(file)) as Record<string, Record<string, string> | undefined>;
      const deps = ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"].flatMap((key) => Object.keys(pkg[key] ?? {}));
      return deps
        .filter((dep) => isForbiddenPackage(dep))
        .filter((dep) => !(file === STREET_3D_MANIFEST && dep === STREET_3D_PACKAGE))
        .map((dep) => `${file}: ${dep}`);
    });
    expect(violations).toEqual([]);
  });

  it("dependency-cruiser rejects every game engine and animation library (lottie-web included)", () => {
    expect(ANIMATION_ENGINE_PACKAGES).toContain("lottie-web");
    expect(forbiddenImports("animation-libraries.js")).toEqual(
      ["@lottiefiles/dotlottie-web", "@rive-app/canvas", "gsap", "lottie-web", "phaser", "pixi.js", "three"].sort(),
    );
  });

  it("dependency-cruiser accepts an ordinary import", () => {
    expect(forbiddenImports("allowed.js")).toEqual([]);
  });
});

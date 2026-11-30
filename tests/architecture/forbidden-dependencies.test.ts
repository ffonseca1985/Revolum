import { describe, expect, it } from "vitest";
import { isForbiddenPackage } from "@evolum/eslint-config/restrictions";
import { listFiles, read } from "./scan.ts";

/** I15 and §8.1: no package.json declares an LLM SDK, an excluded library or Sentry replay. */
describe("forbidden dependencies", () => {
  it("no workspace package.json declares one", () => {
    const manifests = ["package.json", ...listFiles("apps", /^package\.json$/), ...listFiles("packages", /^package\.json$/)];
    expect(manifests.length).toBeGreaterThan(8);
    const violations = manifests.flatMap((file) => {
      const pkg = JSON.parse(read(file)) as Record<string, Record<string, string> | undefined>;
      const deps = ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"].flatMap((key) => Object.keys(pkg[key] ?? {}));
      return deps.filter((dep) => isForbiddenPackage(dep)).map((dep) => `${file}: ${dep}`);
    });
    expect(violations).toEqual([]);
  });
});

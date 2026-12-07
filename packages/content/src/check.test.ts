import { describe, expect, it } from "vitest";
import { formatIssue } from "./domain/issues.ts";
import { fixtureTree, loadFixtures, repoTree, runFixture, runTree } from "./fixture-harness.ts";

const errorsOf = (issues: ReturnType<typeof runTree>["issues"]) => issues.filter((i) => i.level === "error");

describe("content:check on the repository and the base fixtures", () => {
  it("passes on the repository content (Day 1 draft)", () => {
    expect(errorsOf(runTree(repoTree()).issues).map(formatIssue)).toEqual([]);
  });

  it("passes on the base fixtures, all published and signed", () => {
    const result = runTree(fixtureTree({}));
    expect(errorsOf(result.issues).map(formatIssue)).toEqual([]);
    expect(result.model.days.length).toBeGreaterThanOrEqual(6);
  });

  it("the repository Day 1 passes when signed and published (synthetic Reviewers)", () => {
    const result = runTree(fixtureTree({}));
    expect(result.model.days.some((d) => d.value.day_number === 1 && d.value.status === "published")).toBe(true);
  });
});

describe("one invalid fixture per rule (E4)", () => {
  for (const fixture of loadFixtures("invalid")) {
    it(`${fixture.name}: ${fixture.description} → ${fixture.rule}`, () => {
      const issues = runFixture(fixture).issues;
      const hit = issues.find((i) => i.level === "error" && i.rule === fixture.rule);
      expect(hit, `esperava erro ${fixture.rule}; veio:\n${issues.map(formatIssue).join("\n")}`).toBeDefined();
      expect(formatIssue(hit!)).toMatch(/^(content|apps|packages)\/.+ \(regra /);
      if (fixture.message) expect(hit!.message).toMatch(new RegExp(fixture.message));
    });
  }
});

describe("valid fixtures (accepted cases)", () => {
  for (const fixture of loadFixtures("valid")) {
    it(`${fixture.name}: ${fixture.description}`, () => {
      expect(errorsOf(runFixture(fixture).issues).map(formatIssue)).toEqual([]);
    });
  }
});

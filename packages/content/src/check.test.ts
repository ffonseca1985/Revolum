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
      // With `message`, any error of the rule whose message matches counts (a fixture may trip two checks of one rule).
      const pattern = fixture.message ? new RegExp(fixture.message) : undefined;
      const hit = issues.find((i) => i.level === "error" && i.rule === fixture.rule && (!pattern || pattern.test(i.message)));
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

describe("schemas of the game frame (J6)", () => {
  it("I39: the boss_frame schema has no field for lives, time, energy or score", async () => {
    const { bossFrameSchema } = await import("./domain/schemas.ts");
    expect(Object.keys(bossFrameSchema.shape).sort()).toEqual(["hints", "screens", "starts_at_slot", "title"]);
  });

  it("I40: no field of chance in the Tesouro and Descoberta schemas", async () => {
    const { discoverySchema, treasureSchema } = await import("./domain/schemas.ts");
    const keys = [...Object.keys(discoverySchema.shape), ...Object.keys(treasureSchema.shape)];
    expect(keys.filter((k) => /chance|probability|random|weight|rarity/.test(k))).toEqual([]);
  });
});

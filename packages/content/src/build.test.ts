import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { importContent } from "./application/index.ts";
import { evaluateReviewApprovals, type PullRequestReview } from "./domain/approvals.ts";
import { checkContent } from "./domain/check.ts";
import { blockHash, canonicalJson, hashOf, sha256Hex } from "./domain/hash.ts";
import { planImport } from "./domain/import-plan.ts";
import { buildPacks } from "./domain/pack.ts";
import type { Reviewer } from "./domain/schemas.ts";
import type { ContentImportStore } from "./ports/index.ts";
import { fixtureTree, repoTree, runTree, type Tree } from "./fixture-harness.ts";

const build = (tree: Tree, includeDraft: boolean, forgivenessEnabled = false) =>
  buildPacks(runTree(tree).model, { includeDraft, forgivenessEnabled });

/** content/ has several Trilhas; these tests are about the first one. */
const RM = "renovar-a-mente";
const ofPath = <T extends { pack: { path: string } }>(packs: readonly T[], code = RM): T[] => packs.filter((p) => p.pack.path === code);

describe("hash", () => {
  it("sha256Hex matches node:crypto, including accents and Hebrew", () => {
    for (const text of ["", "abc", "Preço do pão: R$ 7,50", "חסד", "x".repeat(1000)]) {
      expect(sha256Hex(text)).toBe(createHash("sha256").update(text, "utf8").digest("hex"));
    }
  });

  it("canonical JSON ignores key order", () => {
    expect(canonicalJson({ b: 1, a: { d: 2, c: [3, { f: 4, e: 5 }] } })).toBe(canonicalJson({ a: { c: [3, { e: 5, f: 4 }], d: 2 }, b: 1 }));
    expect(hashOf({ x: 1, y: 2 })).toBe(hashOf({ y: 2, x: 1 }));
  });

  it("block_hash ignores status and reviews, and changes with the text", () => {
    const block = { id: "b", status: "draft", reviews: [], purpose: "Somar." };
    expect(blockHash({ ...block, status: "published", reviews: [{ domain: "plain_language" }] })).toBe(blockHash(block));
    expect(blockHash({ ...block, purpose: "Subtrair." })).not.toBe(blockHash(block));
  });
});

describe("content:build (RF-37)", () => {
  it("production never publishes drafts: the repository (all draft) yields no pack", () => {
    const { packs, manifest } = build(repoTree(), false);
    expect(packs).toEqual([]);
    // The Trilha is listed even without a published Day: the device shows "Em breve" for each of its Days.
    expect(manifest.paths["renovar-a-mente"]?.days).toEqual({});
    expect(manifest.paths["renovar-a-mente"]?.day_count).toBe(21);
    expect(manifest.draft).toBe(false);
  });

  it("production publishes no draft Tesouro either: manifest.treasures is empty, the segment still names it", () => {
    const { treasures, manifest } = build(repoTree(), false);
    expect(treasures).toEqual([]);
    expect(manifest.treasures).toEqual({});
    expect(manifest.paths["renovar-a-mente"]?.segments[0]).toEqual({
      id: "primeiro-trecho",
      title: "A feira",
      place: "A feira",
      arc: "Olhar com atenção",
      destination: "Conferir se uma oferta vale a pena",
      days: [1, 8],
      boss_day: 8,
      treasure: "como-ler-uma-promocao",
    });
  });

  it("preview with --include-draft builds Days 1, 2, 3, 4, 6, 7 and 8, marked as draft", () => {
    const { packs: all, manifest } = build(repoTree(), true);
    const packs = ofPath(all);
    expect(packs.map((p) => p.pack.day_number)).toEqual([1, 2, 3, 4, 6, 7, 8]);
    expect(packs.every((p) => p.pack.draft)).toBe(true);
    expect(packs[0]!.pack.draft).toBe(true);
    expect(manifest.draft).toBe(true);
    expect(manifest.paths["renovar-a-mente"]?.days["1"]).toBe(packs[0]!.content_hash);
    expect(packs[0]!.pack.format).toBe(2);
  });

  it("production builds signed published Days, with the faith block always inside the pack (I11)", () => {
    const { packs } = build(fixtureTree({}), false);
    const days = packs.map((p) => p.pack.day_number);
    expect(days).toEqual(expect.arrayContaining([1, 3, 7, 12, 16]));
    expect(packs.every((p) => !p.pack.draft)).toBe(true);
    const day1 = ofPath(packs).find((p) => p.pack.day_number === 1)!;
    expect(day1.pack.optional_block?.kind).toBe("story");
  });

  it("the pack hash does not depend on key order nor on anything outside content/ (same pack for everyone)", () => {
    const tree = fixtureTree({});
    const reordered: Tree = new Map(
      [...tree].reverse().map(([file, data]) => [file, JSON.parse(JSON.stringify(data, Object.keys(flatKeys(data)).sort().reverse())) as unknown]),
    );
    expect(build(reordered, false).manifest).toEqual(build(tree, false).manifest);
  });

  it("forgiveness_enabled false serves the techne substitute on Day 16 (P13, RN-105); true serves the forgiveness Lesson", () => {
    const off = ofPath(build(fixtureTree({}), false, false).packs).find((p) => p.pack.day_number === 16)!;
    const on = ofPath(build(fixtureTree({}), false, true).packs).find((p) => p.pack.day_number === 16)!;
    expect(off.pack.regime).toBe("techne");
    expect(off.pack.sensitive_topic).toBe(false);
    expect(on.pack.sensitive_topic).toBe(true);
    expect(on.content_hash).not.toBe(off.content_hash);
  });

  it("a revoked Reviewer's signature unpublishes the block (RN-59)", () => {
    const tree = fixtureTree({});
    const reviewers = tree.get("content/reviewers.yaml") as { reviewers: Record<string, unknown>[] };
    reviewers.reviewers.find((r) => r.github === "rev-math")!.revoked_at = "2026-12-02";
    const result = runTree(tree);
    expect(result.issues.some((i) => i.rule === "RN-59" && i.level === "warning")).toBe(true);
    const days = ofPath(buildPacks(result.model, { includeDraft: false, forgivenessEnabled: false }).packs).map((p) => p.pack.day_number);
    expect(days).not.toContain(1);
  });
});

describe("Guardião, Tesouro and Descoberta in packs and manifest v2 (J6)", () => {
  const preview = () => build(repoTree(), true);

  it("the boss Day pack carries boss_frame (with the Tesouro id) and discovery; Day 1 carries only discovery", () => {
    const packs = ofPath(preview().packs);
    const day8 = packs.find((p) => p.pack.day_number === 8)!.pack;
    const day1 = packs.find((p) => p.pack.day_number === 1)!.pack;
    expect(day8.boss_frame).toMatchObject({ title: "A promoção que engana", starts_at_slot: 3, treasure: "como-ler-uma-promocao" });
    expect(day8.boss_frame!.screens.length).toBeGreaterThanOrEqual(1);
    expect(day8.boss_frame!.screens.length).toBeLessThanOrEqual(3);
    expect(day8.boss_frame!.hints.map((h) => h.slot)).toEqual([3, 4, 5]);
    for (const hint of day8.boss_frame!.hints) {
      expect(hint.steps).toHaveLength(3);
      expect(typeof hint.steps[0]).toBe("string");
      expect(typeof hint.steps[1]).toBe("string");
    }
    expect(day8.discovery).toEqual({ id: "d08-lupa-no-folheto", caption: expect.any(String), art: null });
    expect(day1.discovery?.id).toBe("d01-placa-do-caminho");
    expect(day1).not.toHaveProperty("boss_frame");
    // RN-145: every pre/post slot comes before starts_at_slot.
    const warmUp = day8.lesson!.items.filter((i) => i.assessment_role !== "none").map((i) => i.slot);
    expect(warmUp).toEqual([1, 2]);
    expect(warmUp.every((slot) => slot < day8.boss_frame!.starts_at_slot)).toBe(true);
  });

  it("I39: the boss_frame of the pack has no lives, time, energy or score", () => {
    const frame = ofPath(preview().packs).find((p) => p.pack.day_number === 8)!.pack.boss_frame!;
    expect(Object.keys(frame).sort()).toEqual(["hints", "screens", "starts_at_slot", "title", "treasure"]);
    expect(JSON.stringify(frame)).not.toMatch(/"(lives?|time|timer|energy|score|points|bonus)"/);
  });

  it("the Tesouro pack is listed in manifest.treasures, same for everybody (I11), draft in preview", () => {
    const { treasures, manifest } = preview();
    expect(treasures.map((t) => t.pack.id)).toContain("como-ler-uma-promocao");
    const treasure = treasures.find((t) => t.pack.id === "como-ler-uma-promocao")!;
    expect(manifest.treasures["como-ler-uma-promocao"]).toBe(treasure.content_hash);
    // Every listed Tesouro points at its own pack hash.
    expect(manifest.treasures).toEqual(Object.fromEntries(treasures.map((t) => [t.pack.id, t.content_hash])));
    expect(treasure.content_hash).toBe(hashOf(treasure.pack));
    expect(treasure.pack).toMatchObject({ format: 2, kind: "treasure", draft: true, name: "Como ler uma promoção" });
    expect(treasure.pack.page.sentences.length).toBeGreaterThanOrEqual(1);
    expect(treasure.pack.page.sentences.length).toBeLessThanOrEqual(3);
    // RN-116: in an adult Trilha the outside action is the boss Day's Mission.
    const day8 = ofPath(preview().packs).find((p) => p.pack.day_number === 8)!.pack;
    expect(treasure.pack.outside_action).toBe(day8.mission.main.text);
    expect(build(repoTree(), true).manifest).toEqual(manifest);
  });

  it("signed and published, the Tesouro and the boss Day go to production", () => {
    const { packs, treasures, manifest } = build(fixtureTree({}), false);
    expect(ofPath(packs).some((p) => p.pack.day_number === 8 && p.pack.boss_frame !== undefined)).toBe(true);
    expect(treasures.map((t) => [t.pack.id, t.pack.draft])).toContainEqual(["como-ler-uma-promocao", false]);
    expect(treasures.every((t) => !t.pack.draft)).toBe(true);
    expect(Object.keys(manifest.treasures)).toContain("como-ler-uma-promocao");
    expect(manifest.draft).toBe(false);
  });
});

describe("multi-Trilha (J3)", () => {
  /** Base fixtures plus a second synthetic Trilha whose Day 1 is a copy of the first one's, in its own folder. */
  function twoPaths(): Tree {
    const repo = repoTree();
    const first = repo.get("content/paths/renovar-a-mente.yaml") as Record<string, unknown>;
    // The copy keeps no Descoberta: Descoberta ids are unique (RN-117).
    const { discovery: _discovery, ...day1 } = repo.get("content/days/renovar-a-mente/01.yaml") as Record<string, unknown>;
    // Added before signing, so the synthetic Reviewers sign the copy too.
    return fixtureTree({
      files: {
        "content/paths/segunda-trilha.yaml": { ...first, code: "segunda-trilha", title: "Segunda Trilha", day_count: 5, segments: [{ id: "unico", arc: "Único trecho", days: [1, 5] }] },
        // RF-34 CA4: the pre-test exists only in renovar-a-mente, so the copy has teaching slots only.
        "content/days/segunda-trilha/01.yaml": {
          ...day1,
          path: "segunda-trilha",
          items: (day1.items as Record<string, unknown>[]).map((item) => ({ ...item, assessment_role: "none" })),
        },
      },
    });
  }

  it("two Trilhas, each with a Day 1: no collision in the packs nor in the manifest", () => {
    const tree = twoPaths();
    expect(runTree(tree).issues.filter((i) => i.level === "error").map((i) => `${i.file}: ${i.message}`)).toEqual([]);
    const { packs, manifest } = build(tree, false);
    const day1 = [...ofPath(packs), ...ofPath(packs, "segunda-trilha")].filter((p) => p.pack.day_number === 1);
    expect(day1.map((p) => p.pack.path).sort()).toEqual(["renovar-a-mente", "segunda-trilha"]);
    expect(new Set(packs.filter((p) => p.pack.day_number === 1).map((p) => p.content_hash)).size).toBe(packs.filter((p) => p.pack.day_number === 1).length);
    expect(Object.keys(manifest.paths)).toEqual(expect.arrayContaining(["renovar-a-mente", "segunda-trilha"]));
    expect(manifest.paths["segunda-trilha"]?.days).toEqual({ "1": day1.find((p) => p.pack.path === "segunda-trilha")!.content_hash });
    expect(manifest.paths["renovar-a-mente"]?.days["1"]).toBe(day1.find((p) => p.pack.path === "renovar-a-mente")!.content_hash);
    expect(manifest.paths["segunda-trilha"]?.segments).toEqual([{ id: "unico", title: "Único trecho", place: null, arc: "Único trecho", destination: null, days: [1, 5], boss_day: null, treasure: null }]);
  });

  it("RN-113: one manifest, the same for every device; the build takes no profile, preference or age", () => {
    // buildPacks(model, options): options are includeDraft and forgivenessEnabled, both build-wide.
    expect(buildPacks.length).toBe(2);
    expect(build(twoPaths(), false).manifest).toEqual(build(twoPaths(), false).manifest);
    expect(build(twoPaths(), false).manifest).not.toHaveProperty("path");
  });

  it("the import writes every Trilha, with code and title only (§8.1)", () => {
    const plan = planImport(runTree(twoPaths()).model, { includeDraft: false, forgivenessEnabled: false });
    expect(plan.paths).toEqual(
      expect.arrayContaining([
        { code: "renovar-a-mente", title: "Renovar a Mente" },
        { code: "segunda-trilha", title: "Segunda Trilha" },
      ]),
    );
    expect(plan.paths.every((p) => Object.keys(p).sort().join() === "code,title")).toBe(true);
    expect(
      plan.lessons
        .filter((l) => l.day_number === 1 && [RM, "segunda-trilha"].includes(l.path_code))
        .map((l) => l.path_code)
        .sort(),
    ).toEqual(["renovar-a-mente", "segunda-trilha"]);
  });

  it("a Day beyond the day_count of its Trilha fails (RF-36)", () => {
    const tree = twoPaths();
    const day = structuredClone(tree.get("content/days/renovar-a-mente/03.yaml")) as Record<string, unknown>;
    tree.set("content/days/segunda-trilha/09.yaml", { ...day, path: "segunda-trilha", day_number: 9 });
    expect(runTree(tree).issues.some((i) => i.rule === "RF-36" && /tem 5 Dias/.test(i.message))).toBe(true);
  });
});

/** Every key name found anywhere in the value (used as a JSON.stringify allow-list to reorder keys). */
function flatKeys(value: unknown, out: Record<string, true> = {}): Record<string, true> {
  if (Array.isArray(value)) value.forEach((v) => flatKeys(v, out));
  else if (value !== null && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      out[k] = true;
      flatKeys(v, out);
    }
  }
  return out;
}

describe("review-approvals (RN-59, RN-54)", () => {
  const reviewers: Reviewer[] = [
    { github: "rev-evg", name: "Revisor EVG", domains: ["biblical_evangelical"] },
    { github: "rev-psi", name: "Revisora PSI", domains: ["mental_health"] },
    { github: "rev-jud", name: "Revisor JUD", domains: ["jewish"] },
    { github: "rev-old", name: "Revisor antigo", domains: ["mental_health"], revoked_at: "2026-11-01" },
  ] as Reviewer[];
  const block = { file: "content/days/renovar-a-mente/12.yaml", block_hash: "a".repeat(64), review_domains: ["biblical_evangelical", "mental_health", "jewish"] };
  const review = (login: string, state: PullRequestReview["state"], minute: number): PullRequestReview => ({
    login,
    state,
    submitted_at: `2026-12-06T10:${String(minute).padStart(2, "0")}:00Z`,
  });

  it("approval of only one domain fails for the others", () => {
    const issues = evaluateReviewApprovals({ blocks: [block], reviews: [review("rev-evg", "APPROVED", 1)], reviewers, evidence: [] });
    expect(issues.map((i) => i.message).join("\n")).toMatch(/mental_health[\s\S]*jewish/);
  });

  it("all domains approved passes", () => {
    const reviews = [review("rev-evg", "APPROVED", 1), review("rev-psi", "APPROVED", 2), review("rev-jud", "APPROVED", 3)];
    expect(evaluateReviewApprovals({ blocks: [block], reviews, reviewers, evidence: [] })).toEqual([]);
  });

  it("the jewish Veto fails the check even with every other approval", () => {
    const reviews = [review("rev-evg", "APPROVED", 1), review("rev-psi", "APPROVED", 2), review("rev-jud", "APPROVED", 3), review("rev-jud", "CHANGES_REQUESTED", 4)];
    const issues = evaluateReviewApprovals({ blocks: [block], reviews, reviewers, evidence: [] });
    expect(issues.some((i) => i.rule === "RN-54")).toBe(true);
  });

  it("a revoked Reviewer does not count", () => {
    const reviews = [review("rev-evg", "APPROVED", 1), review("rev-old", "APPROVED", 2), review("rev-jud", "APPROVED", 3)];
    const issues = evaluateReviewApprovals({ blocks: [block], reviews, reviewers, evidence: [] });
    expect(issues.map((i) => i.message).join("\n")).toMatch(/mental_health/);
  });

  it("F-19 evidence in content/approvals approves a domain for that block hash only", () => {
    const reviews = [review("rev-evg", "APPROVED", 1), review("rev-jud", "APPROVED", 3)];
    const evidence = (hash: string) => [{ pr: 7, approvals: [{ domain: "mental_health" as const, reviewer: "Revisora PSI", block_hash: hash, evidence: "e-mail sintético", registered_by: "mantenedor", registered_at: "2026-12-06" }] }];
    expect(evaluateReviewApprovals({ blocks: [block], reviews, reviewers, evidence: evidence(block.block_hash) })).toEqual([]);
    expect(evaluateReviewApprovals({ blocks: [block], reviews, reviewers, evidence: evidence("b".repeat(64)) })).not.toEqual([]);
  });
});

describe("content:import (RF-36 CA2)", () => {
  function memoryStore(): ContentImportStore & { versions: Set<string> } {
    const versions = new Set<string>();
    const key = (k: { path_code: string; day_number: number; content_hash: string }) => `${k.path_code}/${k.day_number}/${k.content_hash}`;
    return {
      versions,
      upsertPath: async () => {},
      upsertCompetencies: async () => {},
      insertMissingTemplates: async () => {},
      lessonVersionExists: async (k) => versions.has(key(k)),
      insertLessonVersion: async (lesson) => void versions.add(key(lesson)),
    };
  }

  it("importing twice creates nothing the second time", async () => {
    const tree = fixtureTree({});
    const check = checkContent({ files: [...tree].map(([path, data]) => ({ path, data })), ui: [], today: "2026-12-06", contentChanged: true });
    const store = memoryStore();
    const first = await importContent(check, store, { includeDraft: false });
    expect(first.inserted).toBeGreaterThan(0);
    expect(first.skipped).toBe(0);
    const second = await importContent(check, store, { includeDraft: false });
    expect(second).toEqual({ inserted: 0, skipped: first.inserted });
    expect(store.versions.size).toBe(first.inserted);
  });
});

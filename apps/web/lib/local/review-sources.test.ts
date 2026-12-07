import type { PackItem } from "@evolum/content/domain";
import { getTemplate, isRetired } from "@evolum/items";
import { describe, expect, it } from "vitest";
import { planReview } from "./attempts";
import { EMPTY_PROGRESS, type ReviewSource } from "./profile-db";
import { liveReviewSources } from "./review-sources";

const templateSource = (code: string, version: number, origin = "h-old"): ReviewSource => ({
  origin_hash: origin,
  item: {
    slot: 4,
    source: "template",
    item_type: "numeric",
    activity_kind: "knowledge",
    competency: "calc.decomposicao",
    assessment_role: "pre",
    template: { code, version, level: getTemplate(code, version)?.level ?? "N0" },
  } as PackItem,
  regime: "techne",
  confessional: false,
});

describe("RN-34b (IJ-12): Revisão and Praticar never generate from a retired version", () => {
  it("mult_decomposicao@1 is retired and @2 is current", () => {
    expect(isRetired("mult_decomposicao", 1)).toBe(true);
    expect(isRetired("mult_decomposicao", 2)).toBe(false);
  });

  it("a source kept from a v1 Day 1 is read as the current version, with its level", () => {
    const live = liveReviewSources([templateSource("mult_decomposicao", 1)]);
    expect(live).toHaveLength(1);
    const item = live[0]!.item;
    expect(item.source === "template" ? item.template : null).toEqual({ code: "mult_decomposicao", version: 2, level: "N2" });
  });

  it("old and new sources of the same code collapse into one; current sources pass untouched", () => {
    const current = templateSource("mult_decomposicao", 2, "h-new");
    expect(liveReviewSources([templateSource("mult_decomposicao", 1), current])).toHaveLength(1);
    const other = templateSource("valor_posicional", 1);
    expect(liveReviewSources([other])).toEqual([other]);
  });

  it("planReview of a due competency whose only source is retired plays the current version", () => {
    const progress = {
      ...EMPTY_PROGRESS,
      competencies: {
        "calc.decomposicao": { code: "calc.decomposicao", reviewable: true, mastered: false, nextReviewOn: "2026-12-01", step: 0, scheduledOn: null, correctMarks: [] },
      },
      review_sources: { "calc.decomposicao": [templateSource("mult_decomposicao", 1)] },
    } as unknown as Parameters<typeof planReview>[0];
    const plan = planReview(progress, "2026-12-06", "0190a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b", []);
    expect(plan).not.toBeNull();
    const item = plan!.source.item;
    expect(item.source === "template" ? item.template.version : null).toBe(2);
  });
});

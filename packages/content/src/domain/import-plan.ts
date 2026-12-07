import type { ContentModel } from "./model.ts";
import { buildPacks, reviewableCompetencies, selectDays, type BuildOptions } from "./pack.ts";
import type { Review, Reviewer } from "./schemas.ts";

/**
 * What content:import writes to the `content` schema (§7.1). Built from the same Day selection as the packs.
 * Nothing of the Sefirot (sefirot_link, Jewish tradition blocks), stories, practices or Protocolo P screens
 * goes to the server (RN-84, §7.1 "Não existem no servidor").
 */

export interface ImportSlot {
  readonly slot: number;
  readonly item_type: string;
  readonly activity_kind: string;
  readonly competency_code: string | null;
  readonly source: "template" | "authored";
  readonly template_code: string | null;
  readonly template_version: number | null;
  readonly authored_item_id: string | null;
  readonly assessment_role: string;
  /** Answer key of an authored knowledge item, for re-grading on the server (RN-23). Null for discernment. */
  readonly answer_key: unknown;
}

export interface ImportReview {
  readonly domain: string;
  readonly reviewer_name: string;
  readonly reviewer_registry: string | null;
  readonly reviewed_at: string;
  readonly block_hash: string;
  readonly approval_ref: string | null;
}

export interface LessonVersionImport {
  readonly path_code: string;
  readonly day_number: number;
  readonly kind: "lesson" | "rest";
  readonly content_hash: string;
  readonly regime: string | null;
  readonly confessional: boolean;
  readonly axes: string[];
  readonly competency_codes: string[];
  readonly knowledge_item_count: number;
  readonly short_slots: number[];
  /** True on the forgiveness Day; the column name never says the topic (RN-102). */
  readonly sensitive_topic: boolean;
  readonly pack_url: string;
  readonly slots: ImportSlot[];
  readonly mission: { readonly code: string; readonly day_number: number; readonly religious_component: string; readonly requires_contact: boolean };
  readonly reviews: ImportReview[];
}

export interface ImportPlan {
  /** Every Trilha: code and title only. subject, audience, difficulty and segments stay out of the server (§8.1). */
  readonly paths: { readonly code: string; readonly title: string }[];
  readonly competencies: { readonly code: string; readonly axis: string; readonly label_pt: string; readonly reviewable: boolean }[];
  readonly templates: { readonly code: string; readonly version: number; readonly competency_code: string; readonly level: string }[];
  readonly lessons: LessonVersionImport[];
}

function importReviews(reviews: readonly Review[], reviewers: readonly Reviewer[]): ImportReview[] {
  return reviews.map((review) => ({
    domain: review.domain,
    reviewer_name: review.name,
    reviewer_registry: review.registry ?? reviewers.find((r) => r.github === review.reviewer)?.registry ?? null,
    reviewed_at: review.reviewed_at,
    block_hash: review.block_hash,
    approval_ref: null,
  }));
}

export function planImport(model: ContentModel, options: BuildOptions): ImportPlan {
  const reviewable = reviewableCompetencies(model, options);
  const { packs } = buildPacks(model, options);
  const lessons = selectDays(model, options).map((selected, index): LessonVersionImport => {
    const { day, mission } = selected;
    const built = packs[index]!;
    const lesson = day.value.kind === "lesson" ? day.value : undefined;
    const items = lesson?.items ?? [];
    return {
      path_code: day.value.path,
      day_number: day.value.day_number,
      kind: day.value.kind,
      content_hash: built.content_hash,
      regime: lesson?.regime ?? null,
      confessional: lesson?.confessional ?? false,
      axes: lesson?.axes ?? [],
      competency_codes: [...new Set(items.flatMap((item) => (item.competency ? [item.competency] : [])))].sort(),
      knowledge_item_count: items.filter((item) => item.activity_kind === "knowledge").length,
      short_slots: lesson ? [...lesson.short_slots].sort((a, b) => a - b) : [],
      sensitive_topic: built.pack.sensitive_topic,
      pack_url: `/packs/${built.content_hash}.json`,
      slots: [...items]
        .sort((a, b) => a.slot - b.slot)
        .map((item) => ({
          slot: item.slot,
          item_type: item.item_type,
          activity_kind: item.activity_kind,
          competency_code: item.competency ?? null,
          source: item.source,
          template_code: item.source === "template" ? item.template.code : null,
          template_version: item.source === "template" ? item.template.version : null,
          authored_item_id: item.source === "authored" ? item.id : null,
          assessment_role: item.assessment_role ?? "none",
          answer_key:
            item.source === "authored" && item.activity_kind === "knowledge"
              ? { answer: item.answer ?? null, reason_answer: item.reason_answer ?? null, steps: item.steps ?? null }
              : null,
        })),
      mission: {
        code: mission.value.code,
        day_number: mission.value.day_number,
        religious_component: mission.value.religious_component,
        requires_contact: mission.value.main.requires_contact,
      },
      reviews: [...importReviews(day.value.reviews, model.reviewers), ...importReviews(mission.value.reviews, model.reviewers)],
    };
  });
  return {
    paths: [...model.paths.values()].map(({ value }) => ({ code: value.code, title: value.title })).sort((a, b) => a.code.localeCompare(b.code)),
    competencies: [...model.competencies.values()].map((c) => ({ code: c.code, axis: c.axis, label_pt: c.label, reviewable: reviewable.has(c.code) })),
    templates: [...model.templates.values()]
      .filter((t) => options.includeDraft || t.value.status === "published")
      .map((t) => ({ code: t.value.code, version: t.value.version, competency_code: t.value.competency, level: t.value.level })),
    lessons,
  };
}

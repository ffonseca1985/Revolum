import { artIdOf, guidePoseArtId, type ArtSource } from "./art.ts";
import { isForgivenessDay } from "./forgiveness.ts";
import { hashOf, sha256Hex } from "./hash.ts";
import { dayKey, optionalBlockKey, templateKey, type ContentModel, type Located, type OptionalBlock } from "./model.ts";
import { displayReference } from "./references.ts";
import type { Books, BossFrame, Day, Discovery, Guide, HintStep, Item, LessonDay, Mission, Path, Reference, Review, Reviewer, Screen, Treasure, Word } from "./schemas.ts";
import { isPublishable, type SignableBlock } from "./signatures.ts";
import type { AgeBand, InputMode, SpeechKind } from "./vocabulary.ts";

/**
 * Pack compiler (§7.3). A pack is identical for every person (I11): the build takes no preference, no profile and
 * no clock. Format 2 (J3): one manifest for every device lists every Trilha and its Days (RN-113). Production includes only blocks marked `published` with valid signatures; `includeDraft` (preview
 * only, RF-37) includes everything and marks the pack `draft: true`.
 */

export const PACK_FORMAT = 2;

export interface PackReference extends Reference {
  /** "Gênesis 12:1-4", generated from the structure (RN-51). */
  readonly display: string;
}

export type PackItem =
  | {
      readonly slot: number;
      readonly source: "template";
      readonly item_type: Item["item_type"];
      readonly activity_kind: "knowledge" | "discernment";
      readonly competency: string | null;
      readonly assessment_role: "none" | "pre" | "post";
      /** RF-64: "keypad" unless the Day asks for a dynamic mode (RN-163). */
      readonly input_mode: InputMode;
      readonly template: { readonly code: string; readonly version: number; readonly level: string };
    }
  | (Omit<Extract<Item, { source: "authored" }>, "competency"> & { readonly competency: string | null });

export interface PackLesson {
  readonly id: string;
  readonly purpose: string;
  readonly screens: Screen[];
  readonly short_screens: Screen[];
  readonly items: PackItem[];
  readonly short_slots: number[];
  readonly tradition: string;
  readonly layer: string;
  readonly references: PackReference[];
  readonly sensitive_flags: string[];
  readonly promise_disclaimer: boolean;
  readonly content_warning: boolean;
  readonly safety_gate: boolean;
  readonly forgiveness_first_screen: string | null;
  /** Present only when the Jewish tradition block of the Day is published with it (RN-82). */
  readonly sefirot_link: { readonly node: string; readonly relation: string } | null;
}

export interface PackMission {
  readonly code: string;
  readonly when: string | null;
  readonly duration_minutes: number | null;
  readonly main: Mission["main"];
  readonly variants: Mission["variants"];
  readonly unsent_only: boolean;
  readonly letter: Mission["letter"] | null;
  readonly religious_component: Mission["religious_component"];
  readonly sensitive_flags: string[];
}

/** Descoberta as published (RN-117): fixed, the same for everybody (I40). */
export interface PackDiscovery {
  readonly id: string;
  readonly caption: string;
  /** Art id of manifest.art (J12), or null. */
  readonly art: string | null;
}

/**
 * Moldura de história of a Guardião as published (RN-115, RN-145, RF-44). No lives, time, energy or score (I39).
 * Player order: the Aquecimento (slots before `starts_at_slot`, no frame title, no screens, no Microlição before
 * them), then title, screens and the Tesouro announced, then the slots from `starts_at_slot` on.
 */
export interface PackBossFrame {
  readonly title: string;
  readonly screens: { readonly id: string; readonly text: string; readonly art: string | null }[];
  readonly starts_at_slot: number;
  /** Id of the Tesouro of the Trecho (manifest.treasures key), for "Ao concluir, você guarda: {name}". */
  readonly treasure: string | null;
  /**
   * One entry per knowledge slot of the frame, three steps each. A string step is authored text; `{ template_explanation:
   * true }` (only step 3 of a generated slot) shows `ItemInstance.explanations.correct` of the generated Item whole.
   */
  readonly hints: { readonly slot: number; readonly steps: readonly [HintStep, HintStep, HintStep] }[];
}

/**
 * A line of a Guia as published (RN-120, RF-46): shown in a balloon with the Guia's name; `imagined` carries the label
 * "fala imaginada", `source` the reference under the text. `fact_ref` is for the Revisor and stays out of the pack.
 */
export interface PackGuideLine {
  readonly guide: string;
  readonly speech_kind: SpeechKind;
  readonly text: string;
  readonly reference: string | null;
}

/** The optional block as published: the block's own fields, without editorial metadata, references displayed. */
export interface PackWord {
  readonly commands: readonly { readonly text: string; readonly adapted: boolean; readonly reference: PackReference }[];
  readonly person: { readonly name: string; readonly text: string; readonly reference: PackReference; readonly verse: { readonly text: string; readonly adapted: boolean; readonly reference: PackReference } | null };
  readonly sages: { readonly text: string; readonly source: string } | null;
  readonly why: string;
  /** RN-50: the story narrates what happened; it is not a promise of result. */
  readonly promise_disclaimer: boolean;
  /** Passagem pelo deserto, said by the Mestre before the lesson (F-20a). Null when not written. */
  readonly desert: { readonly text: string; readonly adapted: boolean; readonly reference: PackReference } | null;
}
export type PackOptionalBlock = { readonly kind: OptionalBlock["kind"] } & Record<string, unknown>;

export interface LessonPack {
  readonly format: typeof PACK_FORMAT;
  /** True in preview builds with draft content (RF-37: banner "PREVIEW, conteúdo em revisão"). */
  readonly draft: boolean;
  readonly path: string;
  readonly day_number: number;
  readonly kind: "lesson" | "rest";
  readonly title: string;
  readonly regime: "techne" | "ethos" | null;
  readonly axes: string[];
  readonly confessional: boolean;
  /** True on the forgiveness Day; the name never says the topic (RN-102). */
  readonly sensitive_topic: boolean;
  readonly lesson: PackLesson | null;
  /** Screens of a Day of pause (RN-27). */
  readonly rest_screens: Screen[] | null;
  readonly mission: PackMission;
  readonly optional_block: PackOptionalBlock | null;
  /** Palavra do Mestre (F-20): the Bible's command, a person of the Bible and the why. Null when not written yet. */
  readonly word: PackWord | null;
  /** F-20a: the desert passage of a Dia de pausa. Null on lesson Days (theirs is in `word`) or when not written. */
  readonly rest_desert: PackWord["desert"];
  /** Competencies practiced in this Day; `reviewable: false` means no spaced review and no Folha (RN-29, RF-16 CA5). */
  readonly competencies: { readonly code: string; readonly axis: string; readonly label: string; readonly reviewable: boolean }[];
  /** Short signatures of the blocks in the pack. */
  readonly reviews: { readonly block: string; readonly domain: string; readonly name: string; readonly reviewed_at: string }[];
  /** Only on the boss Day of a Trecho (RN-115). Absent otherwise. */
  readonly boss_frame?: PackBossFrame;
  /** Only when the Day declares one (RN-117). Absent otherwise. */
  readonly discovery?: PackDiscovery;
  /** Lines of the Guias (RN-120), only of Guias published with the Day. Absent otherwise. */
  readonly guide_lines?: PackGuideLine[];
  /**
   * Guias whose first appearance in the Trilha is this Day (lowest day_number with their lines): "Quem é este guia?"
   * opens by itself here (RF-46). Derived from content, the same for everybody (I11). Absent when empty.
   */
  readonly guide_first?: string[];
}

/** Guia pack (`/packs/{content_hash}.json`, listed in manifest.guides): name and "Quem é este guia?" (RF-46). */
export interface GuidePack {
  readonly format: typeof PACK_FORMAT;
  readonly kind: "guide";
  readonly draft: boolean;
  readonly code: string;
  readonly name: string;
  readonly period: string;
  readonly existed: boolean;
  readonly intro: string;
  /** Poses in content order; the first is the default (RN-120 has no `pose` on a line). `art`: id of manifest.art, or null. */
  readonly poses: { readonly id: string; readonly alt: string; readonly art: string | null }[];
  readonly reviews: { readonly block: string; readonly domain: string; readonly name: string; readonly reviewed_at: string }[];
}

export interface BuiltGuide {
  readonly content_hash: string;
  readonly pack: GuidePack;
}

/**
 * Encontros pack (`/packs/{content_hash}.json`, listed in manifest.encounters; RN-167, Revisão 3.2.1). One file, the
 * same for every device, downloaded with everything else (RN-171): the device filters by Faixa and by the flags
 * locally (I11). Only sayings with a valid approval (preview: drafts too).
 */
export interface EncountersPack {
  readonly format: typeof PACK_FORMAT;
  readonly kind: "encounters";
  readonly draft: boolean;
  readonly figures: {
    readonly id: string;
    readonly name: string;
    readonly tradition: "filosofia" | "biblia" | "judaica";
    readonly audience: AgeBand[];
    readonly portrait: boolean;
    readonly sayings: {
      readonly id: string;
      readonly speech_kind: "source" | "imagined";
      readonly text: string;
      readonly reference: string | null;
      readonly context_line: string | null;
      readonly take: string;
    }[];
  }[];
}

export interface BuiltEncounters {
  readonly content_hash: string;
  readonly pack: EncountersPack;
}

function compileEncounters(model: ContentModel, options: BuildOptions): BuiltEncounters | null {
  let draft = false;
  const figures = [...model.encounters.values()]
    .map((e) => e.value)
    .sort((a, b) => a.figure.localeCompare(b.figure))
    .flatMap((enc) => {
      const figure = model.figures.get(enc.figure)?.value;
      if (!figure) return [];
      const sayings = enc.sayings
        .filter((s) => options.includeDraft || isPublishable(s, model.reviewers))
        .map((s) => {
          if (s.status === "draft") draft = true;
          return {
            id: s.id,
            speech_kind: s.speech_kind,
            text: s.text,
            reference: s.reference ? `${s.reference.work}, ${s.reference.locus}` : null,
            context_line: s.context_line ?? null,
            take: s.take,
          };
        });
      if (sayings.length === 0) return [];
      return [{ id: figure.id, name: figure.name, tradition: enc.kind, audience: [...enc.audience], portrait: figure.jewish_veto_figure !== true, sayings }];
    });
  if (figures.length === 0) return null;
  const pack: EncountersPack = { format: PACK_FORMAT, kind: "encounters", draft, figures };
  return { content_hash: hashOf(pack), pack };
}

/** One art file to serve as /packs/{content_hash}.svg, listed in manifest.art (J7b: the Guia poses). */
export interface BuiltArt {
  readonly id: string;
  readonly content_hash: string;
  readonly text: string;
}

/**
 * Tesouro pack (`/packs/{content_hash}.json`, listed in manifest.treasures). Same for everybody, no credentials (I11).
 * In an adult-only Trilha `outside_action` is the main text of the boss Day's Mission (RN-116).
 */
export interface TreasurePack {
  readonly format: typeof PACK_FORMAT;
  readonly kind: "treasure";
  readonly draft: boolean;
  readonly id: string;
  readonly name: string;
  readonly page: { readonly title: string; readonly sentences: string[]; readonly art: string | null };
  readonly outside_action: string;
  readonly reviews: { readonly block: string; readonly domain: string; readonly name: string; readonly reviewed_at: string }[];
}

export interface BuiltTreasure {
  readonly content_hash: string;
  readonly pack: TreasurePack;
}

/** A Trilha as the manifest lists it (§8.3 of Revisão 3). Catalog metadata, equal for every device. */
export interface ManifestPath {
  readonly title: string;
  readonly subject: string;
  readonly audience: AgeBand[];
  readonly difficulty: number;
  readonly symbol: string;
  readonly color: string;
  readonly guide: string | null;
  readonly day_count: number;
  readonly segments: {
    readonly id: string;
    /** Derived for the interface (RN-177): the `place`, or the `arc` when there is no place. */
    readonly title: string;
    /** RN-177: optional in the manifest (compatibility); `content:check` requires `arc` in the YAML. */
    readonly place?: string | null;
    readonly arc?: string;
    readonly destination?: string | null;
    readonly days: readonly [number, number];
    readonly boss_day: number | null;
    readonly treasure: string | null;
  }[];
  /** day_number → content_hash of /packs/{content_hash}.json. A Day missing here shows "Em breve". */
  readonly days: Record<string, string>;
  /** Bloco `world` (RN-165): destination and the Guia's arrival line only; `kind` never goes to the manifest. */
  readonly world?: { readonly destination: string | null; readonly arrival: readonly PackGuideLine[] };
}

/**
 * Manifest v2 (`/packs/manifest.json`, RN-113): one file, the same for every device, whatever the profile or its
 * preferences. The device keeps every pack it lists, so the list of hashes it asks for says nothing about the Trilha
 * or the age of whoever uses it.
 */
export interface PackManifest {
  readonly format: typeof PACK_FORMAT;
  readonly draft: boolean;
  /** Path code → Trilha. Every Trilha of content/paths, published Days or not. */
  readonly paths: Record<string, ManifestPath>;
  /** Tesouro id → content_hash of its TreasurePack (J6). Only published Tesouros (preview: drafts too). */
  readonly treasures: Record<string, string>;
  /** Guia code → content_hash of its GuidePack (J7). Only published Guias (preview: drafts too). */
  readonly guides: Record<string, string>;
  /** Art id → content_hash of /packs/{content_hash}.svg. J7b: the poses of the published Guias (preview: drafts too). */
  readonly art: Record<string, string>;
  /** content_hash of the EncountersPack (RN-167). Absent when no saying is publishable. */
  readonly encounters?: string;
}

export interface BuiltPack {
  readonly content_hash: string;
  readonly pack: LessonPack;
}

export interface SelectedDay {
  readonly day: Located<Day>;
  readonly mission: Located<Mission>;
  readonly optional: Located<OptionalBlock> | undefined;
  readonly word: Located<Word> | undefined;
  readonly draft: boolean;
}

export interface BuildOptions {
  readonly includeDraft: boolean;
  /** forgiveness_enabled of review-config.yaml (RN-105). */
  readonly forgivenessEnabled: boolean;
}

/** Day choice shared by the pack build and the import: status, signatures, forgiveness switch and its substitute. */
export function selectDays(model: ContentModel, options: BuildOptions): SelectedDay[] {
  const reviewers = model.reviewers;
  const ok = (block: SignableBlock) => options.includeDraft || isPublishable(block, reviewers);
  const templatesOk = (day: Day) =>
    day.kind !== "lesson" ||
    day.items.every((item) => {
      if (item.source !== "template") return true;
      const meta = model.templates.get(templateKey(item.template.code, item.template.version))?.value;
      return meta !== undefined && ok(meta);
    });

  // Grouped by Trilha, then by Day: two Days 1 of different Trilhas never collide (J3).
  const keys = [...new Map(model.days.map((d) => [dayKey(d.value.path, d.value.day_number), d.value] as const))]
    .sort(([, a], [, b]) => a.path.localeCompare(b.path) || a.day_number - b.day_number)
    .map(([key]) => key);
  const selected: SelectedDay[] = [];
  for (const key of keys) {
    const candidates = model.days.filter((d) => dayKey(d.value.path, d.value.day_number) === key);
    const optionalOf = (day: Day) => (day.optional_block ? model.optionalBlocks.get(optionalBlockKey(day.optional_block.kind, day.optional_block.ref)) : undefined);
    const forgiveness = candidates.find((d) => d.value.kind === "lesson" && !d.value.forgiveness_substitute && isForgivenessDay(d.value as LessonDay, model.missions.get(d.value.mission)?.value, optionalOf(d.value)?.value));
    const substitute = candidates.find((d) => d.value.forgiveness_substitute);
    const regular = candidates.find((d) => !d.value.forgiveness_substitute);
    const order = forgiveness ? (options.forgivenessEnabled ? [forgiveness, substitute] : [substitute]) : [regular];
    for (const day of order) {
      if (!day) continue;
      const mission = model.missions.get(day.value.mission);
      if (!mission || !ok(day.value) || !ok(mission.value) || !templatesOk(day.value)) continue;
      const optional = optionalOf(day.value);
      const includedOptional = optional && ok(optional.value.block) ? optional : undefined;
      const word = model.words.get(dayKey(day.value.path, day.value.day_number));
      const includedWord = word && ok(word.value) ? word : undefined;
      const draft = [day.value, mission.value, ...(includedOptional ? [includedOptional.value.block] : []), ...(includedWord ? [includedWord.value] : [])].some((b) => b.status === "draft");
      selected.push({ day, mission, optional: includedOptional, word: includedWord, draft });
      break;
    }
  }
  return selected;
}

/** RN-29: a competency is reviewable with at least one Template or at least six authored knowledge items. */
export function reviewableCompetencies(model: ContentModel, options: BuildOptions): Set<string> {
  const selected = selectDays(model, options);
  const templates = new Set(
    [...model.templates.values()].filter((t) => options.includeDraft || isPublishable(t.value, model.reviewers)).map((t) => t.value.competency),
  );
  const authored = new Map<string, number>();
  for (const { day } of selected) {
    if (day.value.kind !== "lesson") continue;
    for (const item of day.value.items) {
      if (item.source === "authored" && item.activity_kind === "knowledge" && item.competency) {
        authored.set(item.competency, (authored.get(item.competency) ?? 0) + 1);
      }
    }
  }
  return new Set([...templates, ...[...authored].filter(([, count]) => count >= 6).map(([code]) => code)]);
}

const displayRefs = (refs: readonly Reference[], books: Books | undefined): PackReference[] =>
  refs.map((r) => ({ ...r, display: books ? displayReference(r, books) : `${r.book} ${r.chapter}:${r.verse_start}` }));

const EDITORIAL_KEYS = new Set(["status", "reviews", "review_domains", "review_due_at", "topics", "editorial_checklist"]);

/** Recursively replaces every reference object with its displayed form. */
function withDisplay(value: unknown, books: Books | undefined): unknown {
  if (Array.isArray(value)) return value.map((child) => withDisplay(child, books));
  if (value === null || typeof value !== "object") return value;
  const record = value as Record<string, unknown>;
  if (typeof record.book === "string" && typeof record.chapter === "number") return displayRefs([record as unknown as Reference], books)[0];
  return Object.fromEntries(Object.entries(record).filter(([key]) => !EDITORIAL_KEYS.has(key)).map(([key, child]) => [key, withDisplay(child, books)]));
}

function shortReviews(block: string, reviews: readonly Review[], reviewers: readonly Reviewer[]) {
  return reviews.map((review) => ({
    block,
    domain: review.domain,
    name: reviewers.find((r) => r.github === review.reviewer)?.name ?? review.name,
    reviewed_at: review.reviewed_at,
  }));
}

function packItem(item: Item, model: ContentModel): PackItem {
  if (item.source === "template") {
    const level = model.templates.get(templateKey(item.template.code, item.template.version))?.value.level ?? "N0";
    return {
      slot: item.slot,
      source: "template",
      item_type: item.item_type,
      activity_kind: item.activity_kind,
      competency: item.competency ?? null,
      assessment_role: item.assessment_role ?? "none",
      input_mode: item.input_mode ?? "keypad",
      template: { code: item.template.code, version: item.template.version, level },
    };
  }
  return { ...item, competency: item.competency ?? null, assessment_role: item.assessment_role ?? "none" };
}

const verseOf = (v: { text: string; adapted: boolean; reference: Reference }, books: Books | undefined) => ({
  text: v.text,
  adapted: v.adapted,
  reference: displayRefs([v.reference], books)[0]!,
});

/** F-20: the Palavra do Mestre as the player shows it, references with their displayed form. */
function packWord(word: Word, books: Books | undefined): PackWord {
  return {
    commands: word.commands.map((c) => verseOf(c, books)),
    person: {
      name: word.person.name,
      text: word.person.text,
      reference: displayRefs([word.person.reference], books)[0]!,
      verse: word.person.verse ? verseOf(word.person.verse, books) : null,
    },
    sages: word.sages ?? null,
    why: word.why,
    promise_disclaimer: word.promise_disclaimer,
    desert: word.desert ? verseOf(word.desert, books) : null,
  };
}

/** Compiles one selected Day into its pack. */
function compileDay(selected: SelectedDay, model: ContentModel, reviewable: Set<string>, guides: GuideIndex): BuiltPack {
  const { day, mission, optional, word } = selected;
  const value = day.value;
  const books = model.books;
  const reviewers = model.reviewers;
  const lessonDay = value.kind === "lesson" ? value : undefined;
  const jewishIncluded = optional?.value.kind === "jewish_block";
  const competencies = [...new Set(lessonDay?.items.flatMap((item) => (item.competency ? [item.competency] : [])) ?? [])]
    .sort()
    .map((code) => {
      const competency = model.competencies.get(code);
      return { code, axis: competency?.axis ?? "M", label: competency?.label ?? code, reviewable: reviewable.has(code) };
    });

  const pack: LessonPack = {
    format: PACK_FORMAT,
    draft: selected.draft,
    path: value.path,
    day_number: value.day_number,
    kind: value.kind,
    title: value.title,
    regime: lessonDay?.regime ?? null,
    axes: lessonDay?.axes ?? [],
    confessional: lessonDay?.confessional ?? false,
    sensitive_topic: lessonDay ? isForgivenessDay(lessonDay, mission.value, optional?.value) : false,
    lesson: lessonDay
      ? {
          id: lessonDay.id,
          purpose: lessonDay.purpose,
          screens: lessonDay.microlesson.screens,
          short_screens: lessonDay.microlesson.short_screens,
          items: [...lessonDay.items].sort((a, b) => a.slot - b.slot).map((item) => packItem(item, model)),
          short_slots: [...lessonDay.short_slots].sort((a, b) => a - b),
          tradition: lessonDay.tradition,
          layer: lessonDay.layer,
          references: displayRefs(lessonDay.references, books),
          sensitive_flags: lessonDay.sensitive_flags,
          promise_disclaimer: lessonDay.promise_disclaimer,
          content_warning: lessonDay.content_warning ?? false,
          safety_gate: lessonDay.safety_gate ?? false,
          forgiveness_first_screen: lessonDay.forgiveness_first_screen ?? null,
          sefirot_link: lessonDay.sefirot_link && jewishIncluded ? lessonDay.sefirot_link : null,
        }
      : null,
    rest_screens: value.kind === "rest" ? value.screens : null,
    rest_desert: value.kind === "rest" && value.desert ? verseOf(value.desert, books) : null,
    mission: {
      code: mission.value.code,
      when: mission.value.when ?? null,
      duration_minutes: mission.value.duration_minutes ?? null,
      main: mission.value.main,
      variants: mission.value.variants,
      unsent_only: mission.value.unsent_only ?? false,
      letter: mission.value.letter ?? null,
      religious_component: mission.value.religious_component,
      sensitive_flags: mission.value.sensitive_flags,
    },
    optional_block: optional ? ({ kind: optional.value.kind, ...(withDisplay(optional.value.block, books) as object) } as PackOptionalBlock) : null,
    word: word && lessonDay ? packWord(word.value, books) : null,
    competencies,
    reviews: [
      ...shortReviews("lesson", value.reviews, reviewers),
      ...shortReviews("mission", mission.value.reviews, reviewers),
      ...(optional ? shortReviews("optional_block", optional.value.block.reviews, reviewers) : []),
      ...(word ? shortReviews("word", word.value.reviews, reviewers) : []),
    ],
    ...(lessonDay?.boss_frame ? { boss_frame: packBossFrame(lessonDay.boss_frame, model, value.path, value.day_number) } : {}),
    ...(value.discovery ? { discovery: packDiscovery(value.discovery) } : {}),
    ...guideFields(lessonDay, guides),
  };
  return { content_hash: hashOf(pack), pack };
}

/** Guias in the build and, per Trilha, the first Day each one speaks in. */
interface GuideIndex {
  readonly included: ReadonlySet<string>;
  /** `${path}:${guide}` → lowest day_number with lines of that Guia among the selected Days. */
  readonly first: ReadonlyMap<string, number>;
}

const includedLines = (day: LessonDay | undefined, included: ReadonlySet<string>) => (day?.guide_lines ?? []).filter((line) => included.has(line.guide));

function guideIndex(selected: readonly SelectedDay[], included: ReadonlySet<string>): GuideIndex {
  const first = new Map<string, number>();
  for (const { day } of selected) {
    if (day.value.kind !== "lesson") continue;
    for (const line of includedLines(day.value, included)) {
      const key = `${day.value.path}:${line.guide}`;
      first.set(key, Math.min(first.get(key) ?? Infinity, day.value.day_number));
    }
  }
  return { included, first };
}

function guideFields(day: LessonDay | undefined, guides: GuideIndex): Pick<LessonPack, "guide_lines" | "guide_first"> {
  const lines = includedLines(day, guides.included);
  if (!day || lines.length === 0) return {};
  const codes = [...new Set(lines.map((line) => line.guide))];
  const first = codes.filter((code) => guides.first.get(`${day.path}:${code}`) === day.day_number);
  return {
    guide_lines: lines.map((line) => ({ guide: line.guide, speech_kind: line.speech_kind, text: line.text, reference: line.reference ?? null })),
    ...(first.length > 0 ? { guide_first: first } : {}),
  };
}

/** Guias to publish: production takes only `published` and signed ones; preview (RF-37) takes drafts too. */
function compileGuides(model: ContentModel, options: BuildOptions, svgs: ReadonlyMap<string, string>): BuiltGuide[] {
  return [...model.guides.values()]
    .map((g) => g.value)
    .filter((g: Guide) => options.includeDraft || isPublishable(g, model.reviewers))
    .sort((a, b) => a.code.localeCompare(b.code))
    .map((g) => {
      const pack: GuidePack = {
        format: PACK_FORMAT,
        kind: "guide",
        draft: g.status === "draft",
        code: g.code,
        name: g.name,
        period: g.period,
        existed: g.existed,
        intro: g.intro,
        poses: g.poses.map((pose) => {
          const art = guidePoseArtId(g.code, pose.id);
          return { id: pose.id, alt: pose.alt, art: svgs.has(art) ? art : null };
        }),
        reviews: shortReviews("guide", g.reviews, model.reviewers),
      };
      return { content_hash: hashOf(pack), pack };
    });
}

const packDiscovery = (discovery: Discovery): PackDiscovery => ({ id: discovery.id, caption: discovery.caption, art: discovery.art ?? null });

function packBossFrame(frame: BossFrame, model: ContentModel, pathCode: string, dayNumber: number): PackBossFrame {
  const segment = model.paths.get(pathCode)?.value.segments.find((s) => s.boss_day === dayNumber);
  return {
    title: frame.title,
    screens: frame.screens.map((screen) => ({ id: screen.id, text: screen.text, art: screen.art ?? null })),
    starts_at_slot: frame.starts_at_slot,
    treasure: segment?.treasure ?? null,
    hints: [...frame.hints].sort((a, b) => a.slot - b.slot).map((hint) => ({ slot: hint.slot, steps: hint.steps })),
  };
}

/** Tesouros to publish: production takes only `published` and signed ones; preview (RF-37) takes drafts too. */
function compileTreasures(model: ContentModel, options: BuildOptions): BuiltTreasure[] {
  return [...model.treasures.values()]
    .map((t) => t.value)
    .filter((t: Treasure) => options.includeDraft || isPublishable(t, model.reviewers))
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((t) => {
      const pack: TreasurePack = {
        format: PACK_FORMAT,
        kind: "treasure",
        draft: t.status === "draft",
        id: t.id,
        name: t.name,
        page: { title: t.page.title, sentences: [...t.page.sentences], art: t.page.art ?? null },
        outside_action: t.outside_action,
        reviews: shortReviews("treasure", t.reviews, model.reviewers),
      };
      return { content_hash: hashOf(pack), pack };
    });
}

function manifestPath(path: Path, packs: readonly BuiltPack[]): ManifestPath {
  return {
    title: path.title,
    subject: path.subject,
    audience: [...path.audience],
    difficulty: path.difficulty,
    symbol: path.symbol,
    color: path.color,
    guide: path.guide ?? null,
    day_count: path.day_count,
    segments: path.segments.map((s) => ({
      id: s.id,
      title: s.place ?? s.arc,
      place: s.place ?? null,
      arc: s.arc,
      destination: s.destination ?? null,
      days: s.days,
      boss_day: s.boss_day ?? null,
      treasure: s.treasure ?? null,
    })),
    days: Object.fromEntries(packs.filter((p) => p.pack.path === path.code).map((p) => [String(p.pack.day_number), p.content_hash])),
    ...(path.world && (path.world.destination || path.world.arrival)
      ? { world: { destination: path.world.destination ?? null, arrival: (path.world.arrival ?? []).map((l) => ({ guide: l.guide, speech_kind: l.speech_kind, text: l.text, reference: l.reference ?? null })) } }
      : {}),
  };
}

/** Builds every pack and the manifest. Same content, same hashes, whatever the order of keys in the YAML. */
export function buildPacks(
  model: ContentModel,
  options: BuildOptions,
  artSources: readonly ArtSource[] = [],
): { packs: BuiltPack[]; treasures: BuiltTreasure[]; guides: BuiltGuide[]; art: BuiltArt[]; encounters: BuiltEncounters | null; manifest: PackManifest } {
  const reviewable = reviewableCompetencies(model, options);
  const svgs = new Map(
    artSources.filter((a) => a.text !== null && a.path.endsWith(".svg")).map((a) => [artIdOf(a.path), a.text as string]),
  );
  const guides = compileGuides(model, options, svgs);
  // Only the art a published pack names goes out (a draft Guia's drawing stays out of production).
  const art = guides
    .flatMap((g) => g.pack.poses.flatMap((pose) => (pose.art ? [pose.art] : [])))
    .sort()
    .map((id) => ({ id, content_hash: sha256Hex(svgs.get(id) as string), text: svgs.get(id) as string }));
  const selected = selectDays(model, options);
  const index = guideIndex(selected, new Set(guides.map((g) => g.pack.code)));
  const packs = selected.map((day) => compileDay(day, model, reviewable, index));
  const treasures = compileTreasures(model, options);
  const encounters = compileEncounters(model, options);
  const paths = [...model.paths.values()].map((p) => p.value).sort((a, b) => a.code.localeCompare(b.code));
  const manifest: PackManifest = {
    format: PACK_FORMAT,
    draft: packs.some((p) => p.pack.draft) || treasures.some((t) => t.pack.draft) || guides.some((g) => g.pack.draft) || encounters?.pack.draft === true,
    paths: Object.fromEntries(paths.map((path) => [path.code, manifestPath(path, packs)])),
    treasures: Object.fromEntries(treasures.map((t) => [t.pack.id, t.content_hash])),
    guides: Object.fromEntries(guides.map((g) => [g.pack.code, g.content_hash])),
    art: Object.fromEntries(art.map((a) => [a.id, a.content_hash])),
    ...(encounters ? { encounters: encounters.content_hash } : {}),
  };
  return { packs, treasures, guides, art, encounters, manifest };
}

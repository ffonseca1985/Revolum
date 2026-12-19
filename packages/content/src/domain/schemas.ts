import { z } from "zod";
import {
  AGE_BANDS,
  ASSESSMENT_ROLES,
  INPUT_MODES,
  AXES,
  CONTENT_STATUSES,
  EDITORIAL_CHECKLIST_KEYS,
  FREE_TEXT_KINDS,
  ITEM_TYPES,
  LAYERS,
  MAX_DAY_NUMBER,
  REVIEW_DOMAINS,
  SEFIROT_NODES,
  SEFIROT_RELATIONS,
  SENSITIVE_FLAGS,
  SPEECH_KINDS,
  TEMPLATE_LEVELS,
  TRADITIONS,
} from "./vocabulary.ts";

/**
 * Zod schemas of every file under content/ (spec §10 E4, RN-56). All objects are strict: an unknown key fails,
 * so no lock, price or XP gate can sneak into content (I1).
 */

/** Non-empty text. No transform: the validated value stays equal to the file, so block hashes match (RN-59). */
const text = z.string().regex(/\S/, "texto vazio");
const isoDate = z.iso.date();
const slug = z.string().regex(/^[a-z0-9]+([._-][a-z0-9]+)*$/, "use letras minúsculas, números, '.', '_' ou '-'");

// ---------------------------------------------------------------- shared pieces

/** RN-51: structured Bible reference. Display ("Romanos 12:1-2") is generated, never typed. */
export const referenceSchema = z.strictObject({
  book: z.string().regex(/^[1-3A-Z][A-Z]{2}$/, "código de livro de 3 caracteres (ex.: GEN, ROM, 1SA)"),
  chapter: z.int().min(1),
  verse_start: z.int().min(1),
  verse_end: z.int().min(1).optional(),
  chapter_end: z.int().min(1).optional(),
});
export type Reference = z.infer<typeof referenceSchema>;

/** Review signature (glossary "Assinatura de revisão", RN-59). */
export const reviewSchema = z.strictObject({
  domain: z.enum(REVIEW_DOMAINS),
  reviewer: text,
  name: text,
  registry: text.optional(),
  reviewed_at: isoDate,
  block_hash: z.string().regex(/^[0-9a-f]{64}$/, "hash SHA-256 em hexadecimal (64 caracteres)"),
});
export type Review = z.infer<typeof reviewSchema>;

/** Fields every signed block has. */
const blockBase = {
  id: slug,
  status: z.enum(CONTENT_STATUSES),
  review_domains: z.array(z.enum(REVIEW_DOMAINS)).min(1),
  reviews: z.array(reviewSchema),
  review_due_at: isoDate,
  sensitive_flags: z.array(z.enum(SENSITIVE_FLAGS)),
  topics: z.array(slug),
};
/** Blocks identified by a code of their own (missions, templates) have no `id`. */
const { id: _blockId, ...codedBlockBase } = blockBase;

/** RN-56: fields of every block with a regime (lessons and the faith layer). */
const regimeBlock = {
  ...blockBase,
  confessional: z.boolean(),
  tradition: z.enum(TRADITIONS),
  layer: z.enum(LAYERS),
  references: z.array(referenceSchema),
  evidence_level: text.optional(),
  promise_disclaimer: z.boolean(),
};

const requireEvidenceLevel = (block: { tradition: string; evidence_level?: string | undefined }, ctx: z.RefinementCtx) => {
  if (block.tradition === "ciencia" && !block.evidence_level) {
    ctx.addIssue({ code: "custom", path: ["evidence_level"], message: "obrigatório quando tradition é ciencia (RN-56)" });
  }
};

/** A screen of text. `kind: items` marks where the Prática goes; `kind: forgiveness` is the generated screen 2 (RN-100). */
export const screenSchema = z.strictObject({
  id: slug,
  kind: z.enum(["text", "items", "forgiveness"]).optional(),
  text: text.optional(),
  /** "Explicar de outro jeito" (RF-10): alternative text written by a person. */
  alt_text: text.optional(),
  /** Reference to a generated screen, e.g. care/forgiveness.yaml (RN-101 rule 4). */
  ref: text.optional(),
  /** Human audio file name. Forbidden on a forgiveness day (RN-101 rule 14). */
  audio: text.optional(),
  input: z.literal("free_text").optional(),
  free_text_kind: z.enum(FREE_TEXT_KINDS).optional(),
});
export type Screen = z.infer<typeof screenSchema>;

/** A free-text prompt (RN-63): only kinds of the allowed list. */
const freeTextPromptSchema = z.strictObject({
  prompt: text,
  input: z.literal("free_text"),
  free_text_kind: z.enum(FREE_TEXT_KINDS),
});

// ---------------------------------------------------------------- items

const itemBase = {
  slot: z.int().min(1).max(98),
  activity_kind: z.enum(["knowledge", "discernment"]),
  item_type: z.enum(ITEM_TYPES),
  competency: slug.optional(),
  assessment_role: z.enum(ASSESSMENT_ROLES).optional(),
  /** RF-64: only on a numeric Item whose Template declares the mode, never in a measuring slot (RN-163). */
  input_mode: z.enum(INPUT_MODES).optional(),
};

const templateItemSchema = z.strictObject({
  ...itemBase,
  source: z.literal("template"),
  template: z.strictObject({ code: slug, version: z.int().min(1) }),
});

/** Discernment position: a stance with its reasons (RF-12). Never "certo" or "errado". */
const positionSchema = z.strictObject({ text, reasons: text, consequences: text.optional() });

const authoredItemSchema = z
  .strictObject({
    ...itemBase,
    source: z.literal("authored"),
    id: slug,
    prompt: text,
    options: z.array(text).min(2).max(4).optional(),
    /** choice: option index; numeric: number; true_false_reason: boolean. Absent for discernment. */
    answer: z.union([z.int().min(0), z.number(), z.boolean()]).optional(),
    reasons: z.array(text).min(2).max(4).optional(),
    reason_answer: z.int().min(0).optional(),
    steps: z.array(text).min(2).max(6).optional(),
    explanation: text.optional(),
    option_feedback: z.array(text).optional(),
    positions: z.array(positionSchema).min(2).max(3).optional(),
  })
  .superRefine((item, ctx) => {
    const need = (key: keyof typeof item, why: string) => {
      if (item[key] === undefined) ctx.addIssue({ code: "custom", path: [key], message: `obrigatório: ${why}` });
    };
    if (item.activity_kind === "discernment") {
      if (item.item_type !== "choice") ctx.addIssue({ code: "custom", path: ["item_type"], message: "discernimento usa choice (RF-12)" });
      if (item.answer !== undefined) ctx.addIssue({ code: "custom", path: ["answer"], message: "discernimento não tem gabarito (RF-12)" });
      need("options", "opções do discernimento");
      need("positions", "posições com razões (RF-12)");
      return;
    }
    need("explanation", "o porquê do acerto (RF-11 CA3)");
    if (item.item_type === "choice") {
      need("options", "opções");
      if (typeof item.answer !== "number" || !Number.isInteger(item.answer) || item.answer >= (item.options?.length ?? 0)) {
        ctx.addIssue({ code: "custom", path: ["answer"], message: "índice de uma das opções" });
      }
    }
    if (item.item_type === "numeric" && typeof item.answer !== "number") {
      ctx.addIssue({ code: "custom", path: ["answer"], message: "número" });
    }
    if (item.item_type === "true_false_reason") {
      if (typeof item.answer !== "boolean") ctx.addIssue({ code: "custom", path: ["answer"], message: "true ou false" });
      need("reasons", "justificativas para escolher");
      if (item.reason_answer === undefined || item.reason_answer >= (item.reasons?.length ?? 0)) {
        ctx.addIssue({ code: "custom", path: ["reason_answer"], message: "índice de uma das justificativas" });
      }
    }
    if (item.item_type === "sequence") need("steps", "passos na ordem certa");
  });

export const itemSchema = z.discriminatedUnion("source", [templateItemSchema, authoredItemSchema]);
export type Item = z.infer<typeof itemSchema>;
type AuthoredItem = z.infer<typeof authoredItemSchema>;

// ---------------------------------------------------------------- day

const checklistAnswer = z.strictObject({ answer: z.literal("sim"), justification: text });

const optionalBlockRef = z.strictObject({
  kind: z.enum(["story", "practice", "close_day", "jewish_block"]),
  ref: slug,
});

/**
 * Descoberta (RN-117): a fixed detail of the scenery and a short caption the Parada reveals when it is done. Equal for
 * everybody (I40). `art` is an art id of manifest.art (J12); it is not checked before J12.
 */
export const discoverySchema = z.strictObject({ id: slug, caption: text, art: slug.optional() });
export type Discovery = z.infer<typeof discoverySchema>;

/**
 * One step of a Guardião hint. A string is authored text. `{ template_explanation: true }` shows the whole explanation
 * of the generated Item (`ItemInstance.explanations.correct` of @evolum/items). The Template interface exposes no
 * steps, so this marker is accepted only as step 3 of a generated slot (RN-115); steps 1 and 2 are always authored.
 */
export const hintStepSchema = z.union([text, z.strictObject({ template_explanation: z.literal(true) })]);
export type HintStep = z.infer<typeof hintStepSchema>;

/**
 * Moldura de história of a Guardião (RN-115, RN-145, RF-44). There is deliberately no field for lives, time, energy,
 * score or bonus (I39): the object is strict, so any such key fails.
 */
export const bossFrameSchema = z.strictObject({
  title: text,
  /** 1 to 3 opening screens, shown after the Aquecimento (RN-145). */
  screens: z.array(z.strictObject({ id: slug, text, art: slug.optional() })).min(1).max(3),
  /** First slot inside the frame. Slots before it form the Aquecimento (RN-145). */
  starts_at_slot: z.int().min(1).max(98),
  /** "Me dá uma pista": exactly three steps per slot. */
  hints: z.array(z.strictObject({ slot: z.int().min(1).max(98), steps: z.tuple([hintStepSchema, hintStepSchema, hintStepSchema]) })).min(1),
});
export type BossFrame = z.infer<typeof bossFrameSchema>;

/**
 * One line of a Guia in a Day (RN-120, I42). The layer is always declared: `source` (paraphrase, with `reference`),
 * `biographical` (fact, with `fact_ref`) or `imagined` (written by Evolum, shown with "fala imaginada"). The rules that
 * tie the fields to the layer live in guides.ts, so each failure names its rule.
 */
export const guideLineSchema = z.strictObject({
  guide: slug,
  speech_kind: z.enum(SPEECH_KINDS),
  text,
  /** Work and passage, shown under the line (RF-46). Required for `source`. */
  reference: text.optional(),
  /** Id of the fact the Revisor `history` checks. Required for `biographical`; never shown. */
  fact_ref: text.optional(),
});
export type GuideLine = z.infer<typeof guideLineSchema>;

const dayCommon = {
  path: slug,
  day_number: z.int().min(1).max(21),
  title: text,
  mission: slug,
  optional_block: optionalBlockRef.optional(),
  /** This file replaces the forgiveness lesson of the same Day when forgiveness_enabled is false (RN-105). */
  forgiveness_substitute: z.literal(true).optional(),
  /** RN-117: never on a confessional Day nor on a Day with sensitive_flags (I44). */
  discovery: discoverySchema.optional(),
};

export const lessonDaySchema = z
  .strictObject({
    ...regimeBlock,
    ...dayCommon,
    kind: z.literal("lesson"),
    regime: z.enum(["techne", "ethos"]),
    axes: z.array(z.enum(AXES)).min(1),
    /** "Para que serve isso na sua vida" (RF-10). */
    purpose: text,
    microlesson: z.strictObject({ screens: z.array(screenSchema).min(1), short_screens: z.array(screenSchema).min(1) }),
    items: z.array(itemSchema).min(1),
    short_slots: z.array(z.int().min(1)),
    sefirot_link: z.strictObject({ node: z.enum(SEFIROT_NODES), relation: z.enum(SEFIROT_RELATIONS) }).optional(),
    content_warning: z.boolean().optional(),
    safety_gate: z.boolean().optional(),
    forgiveness_first_screen: slug.optional(),
    /** Only on the boss_day of a Trecho (RN-115). */
    boss_frame: bossFrameSchema.optional(),
    /** Lines of the Guia (RN-120). Never on a Day of I43 (faith, sensitive, forgiveness): guides.ts. */
    guide_lines: z.array(guideLineSchema).min(1).optional(),
    editorial_checklist: z.strictObject(Object.fromEntries(EDITORIAL_CHECKLIST_KEYS.map((key) => [key, checklistAnswer]))).optional(),
  })
  .superRefine(requireEvidenceLevel);
export type LessonDay = z.infer<typeof lessonDaySchema>;

/** Day of pause (RN-27): no lesson, no regime, no XP. */
export const restDaySchema = z.strictObject({
  ...blockBase,
  ...dayCommon,
  kind: z.literal("rest"),
  screens: z.array(screenSchema).min(1),
  circle: slug.optional(),
  /** A lembrança do deserto (F-20a): the pause also begins in the desert. Own wording, "(adaptado)" (RN-53). */
  desert: z.strictObject({ reference: referenceSchema, text, adapted: z.boolean() }).optional(),
});
export type RestDay = z.infer<typeof restDaySchema>;

export const daySchema = z.union([lessonDaySchema, restDaySchema]);
export type Day = LessonDay | RestDay;

// ---------------------------------------------------------------- mission (RN-35 to RN-39, I21)

const missionAction = z.strictObject({
  text,
  costs_money: z.boolean(),
  leaves_home: z.boolean(),
  requires_contact: z.boolean(),
});

export const missionSchema = z.strictObject({
  ...codedBlockBase,
  /** Stable code (RN-39), e.g. d01.troco. */
  code: z.string().regex(/^d\d{2}\.[a-z0-9_]+$/, "código estável no formato dNN.nome (RN-39)"),
  day_number: z.int().min(1).max(21),
  /** "Quando" and "quanto tempo" (RF-15): the mission fits in two lines. */
  when: text.optional(),
  duration_minutes: z.int().min(1).optional(),
  main: missionAction,
  variants: z.strictObject({
    no_cost: z.strictObject({
      text,
      costs_money: z.literal(false),
      leaves_home: z.literal(false),
      requires_contact: z.literal(false),
    }),
    solo: missionAction.optional(),
  }),
  unsent_only: z.boolean().optional(),
  letter: freeTextPromptSchema.optional(),
  religious_component: z.enum(["none", "optional"]),
});
export type Mission = z.infer<typeof missionSchema>;

// ---------------------------------------------------------------- faith layer

const keyVerseSchema = z.strictObject({
  reference: referenceSchema,
  text,
  /** RN-53: true = own faithful wording shown with "(adaptado)". false needs a licensed source. */
  adapted: z.boolean(),
  source: slug.optional(),
});

/** História (RF-17): the "Gente que voltou" collection. */
export const storySchema = z
  .strictObject({
    ...regimeBlock,
    regime: z.literal("estudo_fe"),
    activity_kind: z.literal("knowledge"),
    title: text,
    context: text,
    retold_text: text,
    key_verse: keyVerseSchema,
    turn: text,
    comprehension: z.array(authoredItemSchema).length(2),
    reflection: z.strictObject({ question: text }),
    bridge: text,
  })
  .superRefine(requireEvidenceLevel);
export type Story = z.infer<typeof storySchema>;

/**
 * Palavra do Mestre (F-20, decisão do fundador de 12/12/2026: "se a Bíblia manda, então é lei; o foco é a obediência";
 * todos os Dias seguem essa dinâmica). Closes every lesson Day in the Mestre's conversation: what the Bible commands
 * (the text that really orders it, with its reference), a person of the Bible who obeyed or disobeyed and what
 * followed, and "por isso você age assim". Verses in own faithful wording marked "(adaptado)" (RN-53). It never
 * scores, unlocks or counts anything (I44, I5): the Day's game ends before it. Lives in content/words/<Trilha>/NN.yaml.
 */
export const wordSchema = z
  .strictObject({
    ...regimeBlock,
    regime: z.literal("estudo_fe"),
    confessional: z.literal(true),
    path: slug,
    day_number: z.int().min(1).max(21),
    /** "Agora veja o que a Bíblia manda": one or two commands, each the very verse that commands. */
    commands: z.array(keyVerseSchema).min(1).max(2),
    /** The person of the Bible and what happened (retold, short). */
    person: z.strictObject({ name: text, reference: referenceSchema, text, verse: keyVerseSchema.optional() }),
    /** Optional word of the sages (Talmud, Pirkei Avot): speaks for itself and needs the Revisor judeu (RN-89, F-13). */
    sages: z.strictObject({ text, source: text }).optional(),
    /** "Por isso você age assim": the life practice as the way to obey the command, never a command the text lacks. */
    why: text,
    /**
     * Passagem pelo deserto (fundador, 13/12/2026: "toda nova tarefa tem que passar por uma referência do Deserto antes,
     * porque é ali que a alma se eleva"). A desert passage the Mestre says before the lesson starts.
     */
    desert: keyVerseSchema.optional(),
  })
  .superRefine(requireEvidenceLevel);
export type Word = z.infer<typeof wordSchema>;

/** Prática de fé (RF-18): always side by side with a reflective version without invocation. */
export const practiceSchema = z
  .strictObject({
    ...regimeBlock,
    regime: z.literal("pratica_fe"),
    activity_kind: z.literal("contemplative_practice"),
    title: text,
    faith_version: z.strictObject({ title: text, text }),
    reflective_version: z.strictObject({ title: text, text }),
    timer_minutes: z.array(z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(5)])).min(1),
  })
  .superRefine(requireEvidenceLevel);
export type Practice = z.infer<typeof practiceSchema>;

/** Fechar o dia (RF-21): three questions and a short mode. Answers stay on the device. */
export const closeDaySchema = z
  .strictObject({
    ...regimeBlock,
    regime: z.enum(["ethos", "estudo_fe"]),
    title: text,
    questions: z.array(freeTextPromptSchema).length(3),
    short_question: freeTextPromptSchema,
  })
  .superRefine(requireEvidenceLevel);
export type CloseDay = z.infer<typeof closeDaySchema>;

/** Bloco da tradição judaica (glossary, RN-82): 3 to 5 screens about one node or pair. */
export const jewishBlockSchema = z.strictObject({
  ...regimeBlock,
  regime: z.literal("estudo_fe"),
  tradition: z.literal("judaica"),
  layer: z.literal("tradicao_judaica"),
  node: z.enum(SEFIROT_NODES),
  screens: z.array(screenSchema).min(3).max(5),
});
export type JewishBlock = z.infer<typeof jewishBlockSchema>;

/** Roteiro do Círculo (§9.2). */
export const circleSchema = z.strictObject({
  ...blockBase,
  week: z.int().min(1).max(3),
  title: text,
  sections: z.array(z.strictObject({ title: text, minutes: z.int().min(1), text })).min(1),
});
export type Circle = z.infer<typeof circleSchema>;

// ---------------------------------------------------------------- treasure (RN-115, RN-116, I40)

/**
 * Tesouro: a fixed page of the Caderno de descobertas and an action outside the screen, announced before and kept when
 * the Guardião is concluded. Not a currency, not a count, opens nothing (I40). Signed like any block.
 */
export const treasureSchema = z.strictObject({
  ...blockBase,
  sensitive_flags: z.array(z.enum(SENSITIVE_FLAGS)).max(0, "Tesouro não tem sensitive_flags (I39, I44)"),
  /** Name shown in the Map and at the start of the Guardião ("Ao concluir, você guarda: {name}"). */
  name: text,
  page: z.strictObject({ title: text, sentences: z.array(text).min(1).max(3), art: slug.optional() }),
  /** "Para levar lá para fora: …". In an adult-only Trilha it is the main text of the boss Day's Mission (RN-116). */
  outside_action: text,
});
export type Treasure = z.infer<typeof treasureSchema>;

// ---------------------------------------------------------------- guide (RN-120, RF-46)

/**
 * Guia: content/guides/<code>.yaml. Signed like any block (`history` when the person existed). `intro` is the text of
 * "Quem é este guia?". `imagined_allowed` is false when absent. `poses` lists the drawings of J12 (id and alt text).
 */
export const guideSchema = z.strictObject({
  ...codedBlockBase,
  sensitive_flags: z.array(z.enum(SENSITIVE_FLAGS)).max(0, "Guia não tem sensitive_flags (I43)"),
  code: slug,
  name: text,
  period: text,
  existed: z.boolean(),
  intro: text,
  imagined_allowed: z.boolean().optional(),
  poses: z.array(z.strictObject({ id: slug, alt: text })),
});
export type Guide = z.infer<typeof guideSchema>;

/** Traditions of a figure in the planet (RN-168, Revisão 3.2.1). `biblia` and `judaica` are figures of faith (I59). */
export const FIGURE_TRADITIONS = ["filosofia", "biblia", "judaica"] as const;

/** content/figures/<id>.yaml (RN-168): who may stand in the planet. One person, one figure (RF-67 CA2). */
export const figureSchema = z.strictObject({
  id: slug,
  name: text,
  tradition: z.enum(FIGURE_TRADITIONS),
  /** A philosopher that is also a Guia (content/guides/). Only then `imagined` sayings are possible (RN-120). */
  guide: slug.optional(),
  testament: z.enum(["at", "nt"]).optional(),
  /** I54: true → the saying shows without portrait (Veto of the Revisor judeu over the figure). */
  jewish_veto_figure: z.boolean().optional(),
});
export type Figure = z.infer<typeof figureSchema>;

/** One saying of an Encontro (RN-167): a signable block of RN-59, never written by AI for publication (I15). */
const sayingSchema = z.strictObject({
  ...blockBase,
  sensitive_flags: z.array(z.enum(SENSITIVE_FLAGS)).max(0, "dito de Encontro não tem sensitive_flags"),
  speech_kind: z.enum(["source", "imagined"]),
  /** At most 25 words [H]. */
  text,
  /** Required when `source` (work and passage, shown under the saying). */
  reference: z.strictObject({ work: text, locus: text }).optional(),
  /** Required in `biblia` and `judaica` (at most 20 words). */
  context_line: text.optional(),
  /** "Para levar": one action outside the screen, at most 15 words. Never asks to mark, count or come back. */
  take: text,
});
export type Saying = z.infer<typeof sayingSchema>;

/** content/encounters/<figure>.yaml (RN-167): the sayings a figure says when the traveler stops near it (RF-67). */
export const encounterSchema = z.strictObject({
  figure: slug,
  kind: z.enum(FIGURE_TRADITIONS),
  audience: z.array(z.enum(AGE_BANDS)).min(1),
  sayings: z.array(sayingSchema).min(1).max(5),
});
export type Encounter = z.infer<typeof encounterSchema>;

/**
 * content/lint/tradition-terms.yaml (RN-178 d, Revisão 3.2.2): names of traditions and their books that never go on a
 * door plate, a phase header, a destination or a Tesouro title (I62). Whole word, accents ignored.
 */
export const traditionTermsSchema = z.strictObject({
  terms: z.array(text).min(1),
});
export type TraditionTerms = z.infer<typeof traditionTermsSchema>;

/** content/lint/guide-terms.yaml (RN-121, RN-142): words a Guia never says. `guides` limits an entry to those Guias. */
export const guideTermsSchema = z.strictObject({
  terms: z
    .array(
      z.strictObject({
        id: slug,
        rule: text,
        patterns: z.array(text).min(1),
        guides: z.array(slug).min(1).optional(),
        message: text,
      }),
    )
    .min(1),
});
export type GuideTerms = z.infer<typeof guideTermsSchema>;

// ---------------------------------------------------------------- catalogs and configuration

/**
 * Trecho (RN-115): consecutive Days `[first, last]` of a Trilha, optionally ending in a Guardião (J6).
 * RN-177 (Revisão 3.2.2): no `title`. `place` (optional, at most 4 words) names where the phase happens, `arc` (at most
 * 5 words) names what the person does there, `destination` (optional, RN-161) says where it leads. The interface
 * shows "{ordinal} fase · {place, or arc}". Word limits and the plate lint (RN-178) live in journey.ts.
 */
const segmentSchema = z.strictObject({
  id: slug,
  place: text.optional(),
  arc: text,
  destination: text.optional(),
  days: z.tuple([z.int().min(1), z.int().min(1)]),
  boss_day: z.int().min(1).optional(),
  treasure: slug.optional(),
});

/**
 * Trilha (§8.3 of Revisão 3). The matrix age × subject × difficulty is catalog metadata: each cell that exists is
 * one Trilha with its own code. `subject`, `audience` and `difficulty` never go to the server (§8.1).
 */
/** Kind of world in the Mapa (RN-160): which question the Trilha answers. Never goes to the manifest. */
export const WORLD_KINDS = ["como_eu_penso", "quem_eu_me_torno"] as const;

/**
 * Bloco `world` of a Trilha (RN-165, Revisão 3.2.1, BM-4). Only `kind`, `destination` and `arrival`: `landmark` and
 * `opening_ref` are refused (strictObject), because the symbol already exists and a faith reference per Trilha would
 * bring faith into the Mapa (I55). `arrival` is the Guia's arrival line (RF-61), so it needs a Guia on the Trilha.
 */
export const worldSchema = z.strictObject({
  kind: z.enum(WORLD_KINDS),
  /** Destination as a capability in life (RN-161, DF-1): "Fazer as contas da feira sem medo". */
  destination: text.optional(),
  arrival: z.array(guideLineSchema).min(1).max(3).optional(),
});
export type World = z.infer<typeof worldSchema>;

export const pathSchema = z.strictObject({
  code: slug,
  title: text,
  subject: slug,
  audience: z.array(z.enum(AGE_BANDS)).min(1),
  difficulty: z.int().min(1).max(3),
  symbol: slug,
  color: z.string().regex(/^#[0-9a-f]{6}$/, "cor em hexadecimal minúsculo, ex.: #1f5f3f"),
  guide: slug.optional(),
  day_count: z.int().min(1).max(MAX_DAY_NUMBER),
  segments: z.array(segmentSchema).min(1),
  world: worldSchema.optional(),
});
export type Path = z.infer<typeof pathSchema>;

export const booksSchema = z.strictObject({
  versification: text,
  books: z
    .array(z.strictObject({ code: z.string().regex(/^[1-3A-Z][A-Z]{2}$/), name: text, abbr: text, testament: z.enum(["OT", "NT"]) }))
    .min(1),
});
export type Books = z.infer<typeof booksSchema>;

/** Translation or source (RN-53). Literal Bible text only with a granted license for public packs (N15). */
export const sourceSchema = z.strictObject({
  code: slug,
  tradition: z.enum(TRADITIONS),
  title: text,
  edition: text.optional(),
  translator: text.optional(),
  license: z.strictObject({
    status: z.enum(["none", "requested", "granted"]),
    credit: text.optional(),
    public_pack_distribution: z.boolean(),
    notes: text.optional(),
  }),
});
export type Source = z.infer<typeof sourceSchema>;

export const competenciesSchema = z.strictObject({
  competencies: z.array(z.strictObject({ code: slug, axis: z.enum(AXES), label: text })).min(1),
});
export type Competency = z.infer<typeof competenciesSchema>["competencies"][number];

/** Template metadata (template_meta): signatures of the math educator (RN-34). Code lives in @evolum/items. */
export const templateMetaSchema = z.strictObject({
  ...codedBlockBase,
  code: slug,
  version: z.int().min(1),
  competency: slug,
  level: z.enum(TEMPLATE_LEVELS),
  item_type: z.enum(ITEM_TYPES),
  /** RN-163: dynamic answer modes this Template supports besides the keypad (RF-64). */
  input_modes: z.array(z.enum(INPUT_MODES)).min(1).optional(),
});
export const templatesMetaSchema = z.strictObject({ templates: z.array(z.unknown()) });
export type TemplateMeta = z.infer<typeof templateMetaSchema>;

export const reviewersSchema = z.strictObject({
  reviewers: z.array(
    z.strictObject({
      github: text,
      name: text,
      domains: z.array(z.enum(REVIEW_DOMAINS)).min(1),
      registry: text.optional(),
      /** RN-128: psychologist with experience in childhood; required to sign Guide lines and help texts for minors. */
      child_specialist: z.boolean().optional(),
      revoked_at: isoDate.optional(),
    }),
  ),
});
export type Reviewer = z.infer<typeof reviewersSchema>["reviewers"][number];

export const topicsSchema = z.strictObject({ topics: z.array(z.strictObject({ code: slug, label: text })).min(1) });

export const reviewConfigSchema = z.strictObject({
  domains: z.strictObject(Object.fromEntries(REVIEW_DOMAINS.map((domain) => [domain, z.boolean()]))),
  /** RN-105: false swaps the forgiveness lesson for its techne substitute. */
  forgiveness_enabled: z.boolean(),
  /** RN-93: the build turns it on in production only if every Jewish block is signed by `jewish`. */
  sefirot_map: z.boolean(),
  /** §9.1 item 4: Days of the 7-day slice. */
  slice_days: z.array(z.int().min(1).max(21)).min(1),
});
export type ReviewConfig = z.infer<typeof reviewConfigSchema>;

const termException = z.strictObject({
  path: text,
  block_hash: z.string().regex(/^[0-9a-f]{64}$/).optional(),
  reason: text,
  signature: z.strictObject({ domain: z.enum(REVIEW_DOMAINS), reviewer: text, reviewed_at: isoDate }).optional(),
  /** The exception covers only these fields of the file (dotted globs, e.g. `microlesson.**`). */
  fields: z.array(text).min(1).optional(),
  /** The exception covers only Days of a Trilha whose audience is exactly [adult]; pointing at any other Day fails. */
  adult_only: z.boolean().optional(),
});

/** content/lint/terms.yaml (RN-58a). */
export const termsSchema = z.strictObject({
  terms: z.array(
    z.strictObject({
      id: slug,
      rule: text,
      kind: z.enum(["phrase", "cooccurrence", "unicode_range", "identifier", "restricted_names"]),
      scope: z.enum(["content", "ui", "both"]),
      /** phrase: one entry per pattern; identifier: exact code identifier. */
      patterns: z.array(text).optional(),
      /** cooccurrence: any of `patterns` in the same sentence as any of `with`. */
      with: z.array(text).optional(),
      /** cooccurrence words that accept a per-block exception signed by `jewish` (RN-88). */
      exceptable_with: z.array(text).optional(),
      /** unicode_range: inclusive hex code points. */
      range: z.tuple([z.string().regex(/^[0-9A-F]{4}$/), z.string().regex(/^[0-9A-F]{4}$/)]).optional(),
      /** Only these paths are scanned (glob with **). */
      paths: z.array(text).optional(),
      /**
       * Content only: when present, the term is checked only in these fields of these files (file glob + dotted field
       * globs), e.g. the game fields (title, boss_frame, discovery, Tesouro). Interface text is always checked.
       */
      content_fields: z.array(z.strictObject({ path: text, fields: z.array(text).min(1) })).min(1).optional(),
      /** These paths are allowed to use the term (restricted_names, RN-94). */
      allowed_paths: z.array(text).optional(),
      /** Content may use the term only in blocks that declare the `jewish` domain (RN-87). */
      content_requires_jewish_domain: z.boolean().optional(),
      exceptions: z.array(termException).optional(),
      /** Exceptions accepted only with a signature of this domain. */
      exceptions_require: z.enum(REVIEW_DOMAINS).optional(),
      /**
       * `warning` marks a term for the Revisor without failing the build: a historical word that may appear but must be
       * read in context ("fariseu", "legalista"; propostas 15 e 17 de 19/12/2026). Default `error`.
       */
      level: z.enum(["error", "warning"]).optional(),
      message: text,
    }),
  ),
});
export type Terms = z.infer<typeof termsSchema>;
export type TermEntry = Terms["terms"][number];

/** content/care/contacts.yaml (RF-23 CA2, RN-61). */
export const contactsSchema = z.strictObject({
  max_age_days: z.int().min(1),
  contacts: z
    .array(
      z.strictObject({
        code: slug,
        number: z.string().regex(/^\d{3}$/, "número curto de 3 dígitos"),
        name: text,
        description: text,
        url: z.url().optional(),
        source_url: z.url(),
        verified_at: isoDate,
        verified_by: text,
      }),
    )
    .min(1),
  services: z.array(z.strictObject({ code: slug, name: text, description: text })),
});
export type Contacts = z.infer<typeof contactsSchema>;

/** content/care/flags.yaml (RN-52): the fixed protection block of each sensitive flag. */
export const flagsSchema = z.strictObject({
  ...blockBase,
  flags: z.strictObject(
    Object.fromEntries(
      SENSITIVE_FLAGS.map((flag) => [
        flag,
        z.array(z.union([z.strictObject({ contact: slug }), z.strictObject({ service: slug }), z.strictObject({ text })])).min(1),
      ]),
    ),
  ),
});
export type Flags = z.infer<typeof flagsSchema>;

/** content/care/forgiveness.yaml: screen 2 "O que perdão não é" (RN-100 item 3). */
export const forgivenessSchema = z.strictObject({
  ...blockBase,
  title: text,
  lines: z.array(text).min(1),
  help_button: text,
});

/** content/approvals/{pr}.yaml: F-19 evidence registered by an operator (RN-59). */
export const approvalsSchema = z.strictObject({
  pr: z.int().min(1),
  approvals: z.array(
    z.strictObject({
      block_hash: z.string().regex(/^[0-9a-f]{64}$/),
      domain: z.enum(REVIEW_DOMAINS),
      reviewer: text,
      evidence: text,
      registered_by: text,
      registered_at: isoDate,
    }),
  ),
});
export type Approvals = z.infer<typeof approvalsSchema>;


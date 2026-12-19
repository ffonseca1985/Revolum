/**
 * Closed vocabularies of the content model (spec §1, §6.7, §6.10, §7.1). Values are business data and keep
 * the spelling of the specification (docs/adr/idioma-do-codigo.md).
 */

export const REGIMES = ["techne", "ethos", "estudo_fe", "pratica_fe"] as const;
export const FAITH_REGIMES: readonly string[] = ["estudo_fe", "pratica_fe"];
export const ACTIVITY_KINDS = ["knowledge", "discernment", "contemplative_practice"] as const;
export const TRADITIONS = ["biblia", "judaica", "crista", "filosofia", "ciencia", "evolum"] as const;
export const LAYERS = ["texto", "tradicao_judaica", "tradicao_crista", "metodo", "ciencia", "aplicacao"] as const;
export const AXES = ["M", "$", "E", "C", "A", "D"] as const;
export const ITEM_TYPES = ["numeric", "choice", "true_false_reason", "sequence"] as const;
export const ASSESSMENT_ROLES = ["none", "pre", "post"] as const;
/** RF-64, RN-163 (Revisão 3.2.1): how a numeric Item is answered. `keypad` is the field of always. */
export const INPUT_MODES = ["keypad", "number_line", "money"] as const;
export type InputMode = (typeof INPUT_MODES)[number];
export const CONTENT_STATUSES = ["draft", "published"] as const;
/** Faixa etária (glossary of Revisão 3). A Trilha lists the bands it serves in `audience`. */
export const AGE_BANDS = ["child_6_9", "child_10_12", "teen_13_17", "adult"] as const;
export type AgeBand = (typeof AGE_BANDS)[number];
/**
 * Highest `day_count` a Trilha may have, and the last static route `/day/[n]` (RF-09, MJ-3). apps/web keeps a copy
 * in lib/path/days.ts, tested equal, so the client bundle does not import this package.
 */
export const MAX_DAY_NUMBER = 30;
/** The Trilha every adult Visitor starts in (RF-02 CA4) and the one the v1 device data belongs to (RN-112). */
export const DEFAULT_PATH_CODE = "renovar-a-mente";
/** RN-136: Nm is N− (below N0). */
export const TEMPLATE_LEVELS = ["Nm", "N0", "N1", "N2", "N3", "N4", "N5", "N6"] as const;

/** RN-54. `biblical_catholic` and `biblical_pentecostal` exist in the enum and are switched off in review-config.yaml. */
export const REVIEW_DOMAINS = [
  "math_education",
  "finance",
  "mental_health",
  "biblical_evangelical",
  "biblical_catholic",
  "biblical_pentecostal",
  "jewish",
  "plain_language",
  // Revisão 3 (migration 0003_review_domain_history, J7): historian of the Guides and teacher of the early years.
  "history",
  "early_education",
  // Revisão 3.2.4 (migration 0004_review_domain_business_law, 19/12/2026): advogado de direito empresarial e tributário
  // das Trilhas de negócio (Negócios, Empresa): contrato, CNPJ/MEI, imposto, coobrigação.
  "business_law",
] as const;

/**
 * Guias of the family test (FJ-06, list item 28 of §11): Pitágoras, Sócrates and the Protagonista (`companion` until
 * E-27 gives the name). No other code is accepted: no biblical figure, no visitor (RN-122).
 */
export const GUIDE_CODES = ["pitagoras", "socrates", "companion"] as const;
/** I42: the layer of every line of a character. */
export const SPEECH_KINDS = ["source", "biographical", "imagined"] as const;
export type SpeechKind = (typeof SPEECH_KINDS)[number];

/** RN-52: each flag maps to a fixed protection block in content/care/flags.yaml. */
export const SENSITIVE_FLAGS = ["suicidio", "saude_mental", "abuso_poder", "perdao_violencia", "luto", "infertilidade", "doenca"] as const;

/** RN-80: closed list. No value for a lateral Sefirah alone, none for keter. */
export const SEFIROT_NODES = ["chochmah_binah", "daat", "chesed_gevurah", "tiferet", "netzach_hod", "yesod", "malchut"] as const;
/** RN-83: `equivale_a` does not exist. */
export const SEFIROT_RELATIONS = ["inspira", "analogia_parcial"] as const;

/** RN-63 / I12: the only free-text fields content may declare. Notebook and support map are app screens, not content. */
export const FREE_TEXT_KINDS = ["day1_open_answer", "close_day", "unsent_letter"] as const;

/** Topics whose lessons need the editorial checklist of RN-55. */
export const CHECKLIST_TOPICS: readonly string[] = ["esforco", "disciplina", "contentamento"];
/** Topics that make a block narrate a miracle of healing or provision (RN-50). */
export const MIRACLE_TOPICS: readonly string[] = ["milagre_cura", "milagre_provisao"];
export const FORGIVENESS_TOPIC = "perdao";

/** The four questions of RN-55, as YAML keys of `editorial_checklist`. */
export const EDITORIAL_CHECKLIST_KEYS = [
  "respectful_to_poorest",
  "acknowledges_limits",
  "collective_path",
  "flour_and_torah",
] as const;

export type Regime = (typeof REGIMES)[number];
export type ReviewDomain = (typeof REVIEW_DOMAINS)[number];
export type SensitiveFlag = (typeof SENSITIVE_FLAGS)[number];
export type SefirotNode = (typeof SEFIROT_NODES)[number];

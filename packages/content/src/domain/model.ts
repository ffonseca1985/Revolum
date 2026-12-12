import { z } from "zod";
import { error, type Issue } from "./issues.ts";
import {
  approvalsSchema,
  booksSchema,
  circleSchema,
  closeDaySchema,
  competenciesSchema,
  contactsSchema,
  daySchema,
  flagsSchema,
  forgivenessSchema,
  guideSchema,
  figureSchema,
  encounterSchema,
  guideTermsSchema,
  traditionTermsSchema,
  jewishBlockSchema,
  missionSchema,
  pathSchema,
  practiceSchema,
  reviewConfigSchema,
  reviewersSchema,
  sourceSchema,
  storySchema,
  wordSchema,
  type Word,
  templateMetaSchema,
  templatesMetaSchema,
  termsSchema,
  topicsSchema,
  treasureSchema,
  type Approvals,
  type Books,
  type Circle,
  type CloseDay,
  type Competency,
  type Contacts,
  type Day,
  type Flags,
  type Guide,
  type Figure,
  type Encounter,
  type GuideTerms,
  type JewishBlock,
  type Mission,
  type Path,
  type Practice,
  type ReviewConfig,
  type Reviewer,
  type Source,
  type Story,
  type TemplateMeta,
  type Terms,
  type Treasure,
} from "./schemas.ts";

/** A content file already parsed from YAML or JSON. `path` is relative to the repository root. */
export interface ParsedFile {
  readonly path: string;
  readonly data: unknown;
}

/** A source file of the interface (apps/web, packages/ui), scanned by the term lint (RN-58a). */
export interface UiSourceFile {
  readonly path: string;
  readonly text: string;
}

export interface Located<T> {
  readonly file: string;
  readonly value: T;
}

export type OptionalBlockKind = "story" | "practice" | "close_day" | "jewish_block";
export type OptionalBlock =
  | { readonly kind: "story"; readonly block: Story }
  | { readonly kind: "practice"; readonly block: Practice }
  | { readonly kind: "close_day"; readonly block: CloseDay }
  | { readonly kind: "jewish_block"; readonly block: JewishBlock };

/** Every content file, validated and indexed. Files that failed their schema are left out (their issues say why). */
export interface ContentModel {
  readonly raw: readonly ParsedFile[];
  readonly days: Located<Day>[];
  readonly missions: Map<string, Located<Mission>>;
  readonly optionalBlocks: Map<string, Located<OptionalBlock>>;
  readonly circles: Map<string, Located<Circle>>;
  readonly templates: Map<string, Located<TemplateMeta>>;
  readonly sources: Map<string, Source>;
  readonly competencies: Map<string, Competency>;
  readonly approvals: Approvals[];
  /** Trilhas by code (content/paths/<code>.yaml). */
  readonly paths: Map<string, Located<Path>>;
  /** Tesouros by id (content/treasures/<id>.yaml, RN-115). */
  readonly treasures: Map<string, Located<Treasure>>;
  /** Guias by code (content/guides/<code>.yaml, RN-120). */
  readonly guides: Map<string, Located<Guide>>;
  /** Figures that may stand in the planet (content/figures/<id>.yaml, RN-168). */
  readonly figures: Map<string, Located<Figure>>;
  /** Encontros by figure (content/encounters/<figure>.yaml, RN-167). */
  readonly encounters: Map<string, Located<Encounter>>;
  /** Palavra do Mestre by Day (content/words/<Trilha>/NN.yaml, F-20), keyed by dayKey. */
  readonly words: Map<string, Located<Word>>;
  readonly books?: Books | undefined;
  readonly reviewers: Reviewer[];
  readonly topics: Set<string>;
  readonly config?: ReviewConfig | undefined;
  readonly terms?: Located<Terms>;
  /** content/lint/guide-terms.yaml (RN-121, RN-142). */
  readonly guideTerms?: Located<GuideTerms>;
  /** content/lint/tradition-terms.yaml (RN-178 d). */
  readonly traditionTerms?: Located<{ terms: string[] }>;
  readonly contacts?: Located<Contacts>;
  readonly flags?: Located<Flags>;
  readonly forgiveness?: Located<z.infer<typeof forgivenessSchema>>;
  /** content/templates/lock.json from @evolum/items (E3). `undefined` when the file does not exist. */
  readonly lock?: unknown;
}

export const optionalBlockKey = (kind: OptionalBlockKind, id: string) => `${kind}:${id}`;
export const templateKey = (code: string, version: number) => `${code}@${version}`;
/** Key of a Day of a Trilha, the same on the device (RN-112) and in the economy subject id: "{path_code}:{day_number}". */
export const dayKey = (pathCode: string, dayNumber: number) => `${pathCode}:${dayNumber}`;
/** Folder of a Day file: content/days/<path_code>/NN.yaml. */
export const dayFolder = (file: string) => file.split("/")[2] ?? "";

const SINGLETONS = {
  "content/sources/books.yaml": "books",
  "content/competencies.yaml": "competencies",
  "content/reviewers.yaml": "reviewers",
  "content/topics.yaml": "topics",
  "content/review-config.yaml": "config",
  "content/lint/terms.yaml": "terms",
  "content/lint/guide-terms.yaml": "guideTerms",
  "content/lint/tradition-terms.yaml": "traditionTerms",
  "content/care/contacts.yaml": "contacts",
  "content/care/flags.yaml": "flags",
  "content/care/forgiveness.yaml": "forgiveness",
  "content/templates/meta.yaml": "templates",
} as const;

let localeSet = false;

/** Validates `data` against `schema`; failures become issues with the field path. */
function validate<T>(schema: z.ZodType<T>, file: string, data: unknown, issues: Issue[], fieldPrefix = ""): T | undefined {
  if (!localeSet) {
    z.config(z.locales.ptBR());
    localeSet = true;
  }
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  for (const issue of result.error.issues) {
    const field = [fieldPrefix, ...issue.path.map(String)].filter(Boolean).join(".");
    issues.push(error(file, "schema", issue.message, field || undefined));
  }
  return undefined;
}

/** Builds the model from parsed files. Unknown files under content/ are errors: nothing is published unvalidated. */
export function loadModel(files: readonly ParsedFile[], issues: Issue[]): ContentModel {
  const model = {
    raw: files,
    days: [] as Located<Day>[],
    missions: new Map<string, Located<Mission>>(),
    optionalBlocks: new Map<string, Located<OptionalBlock>>(),
    circles: new Map<string, Located<Circle>>(),
    templates: new Map<string, Located<TemplateMeta>>(),
    sources: new Map<string, Source>(),
    competencies: new Map<string, Competency>(),
    approvals: [] as Approvals[],
    paths: new Map<string, Located<Path>>(),
    treasures: new Map<string, Located<Treasure>>(),
    guides: new Map<string, Located<Guide>>(),
    figures: new Map<string, Located<Figure>>(),
    encounters: new Map<string, Located<Encounter>>(),
    words: new Map<string, Located<Word>>(),
    reviewers: [] as Reviewer[],
    topics: new Set<string>(),
  } as {
    -readonly [K in keyof ContentModel]: ContentModel[K];
  };

  const addBlock = (kind: OptionalBlockKind, file: string, block: OptionalBlock["block"] | undefined) => {
    if (!block) return;
    const key = optionalBlockKey(kind, block.id);
    if (model.optionalBlocks.has(key)) issues.push(error(file, "schema", `id repetido: ${block.id}`, "id"));
    model.optionalBlocks.set(key, { file, value: { kind, block } as OptionalBlock });
  };

  for (const { path, data } of files) {
    const dir = path.split("/").slice(0, -1).join("/");
    const singleton = SINGLETONS[path as keyof typeof SINGLETONS];
    if (path === "content/templates/lock.json") model.lock = data;
    else if (singleton === "books") model.books = validate(booksSchema, path, data, issues);
    else if (singleton === "competencies") {
      for (const c of validate(competenciesSchema, path, data, issues)?.competencies ?? []) model.competencies.set(c.code, c);
    } else if (singleton === "reviewers") model.reviewers = validate(reviewersSchema, path, data, issues)?.reviewers ?? [];
    else if (singleton === "topics") {
      for (const t of validate(topicsSchema, path, data, issues)?.topics ?? []) model.topics.add(t.code);
    } else if (singleton === "config") model.config = validate(reviewConfigSchema, path, data, issues);
    else if (singleton === "terms") {
      const value = validate(termsSchema, path, data, issues);
      if (value) model.terms = { file: path, value };
    } else if (singleton === "guideTerms") {
      const value = validate(guideTermsSchema, path, data, issues);
      if (value) model.guideTerms = { file: path, value };
    } else if (singleton === "traditionTerms") {
      const value = validate(traditionTermsSchema, path, data, issues);
      if (value) model.traditionTerms = { file: path, value };
    } else if (singleton === "contacts") {
      const value = validate(contactsSchema, path, data, issues);
      if (value) model.contacts = { file: path, value };
    } else if (singleton === "flags") {
      const value = validate(flagsSchema, path, data, issues);
      if (value) model.flags = { file: path, value };
    } else if (singleton === "forgiveness") {
      const value = validate(forgivenessSchema, path, data, issues);
      if (value) model.forgiveness = { file: path, value };
    } else if (singleton === "templates") {
      const list = validate(templatesMetaSchema, path, data, issues)?.templates ?? [];
      list.forEach((entry, index) => {
        const meta = validate(templateMetaSchema, path, entry, issues, `templates.${index}`);
        if (meta) model.templates.set(templateKey(meta.code, meta.version), { file: path, value: meta });
      });
    } else if (dir === "content/days") {
      issues.push(error(path, "RF-36", "Dia fora da pasta da Trilha: use content/days/<código da Trilha>/NN.yaml"));
    } else if (/^content\/days\/[^/]+$/.test(dir)) {
      const day = validate(daySchema, path, data, issues);
      if (day) model.days.push({ file: path, value: day });
    } else if (dir === "content/missions") {
      const mission = validate(missionSchema, path, data, issues);
      if (mission) {
        if (model.missions.has(mission.code)) issues.push(error(path, "RN-39", `código de Missão repetido: ${mission.code}`, "code"));
        model.missions.set(mission.code, { file: path, value: mission });
      }
    } else if (/^content\/words\/[^/]+$/.test(dir)) {
      const word = validate(wordSchema, path, data, issues);
      if (word) {
        const key = dayKey(word.path, word.day_number);
        if (model.words.has(key)) issues.push(error(path, "F-20", `duas Palavras do Mestre para o Dia ${word.day_number} de ${word.path}`, "day_number"));
        else if (path !== `content/words/${word.path}/${String(word.day_number).padStart(2, "0")}.yaml`) issues.push(error(path, "RF-36", `a Palavra do Mestre do Dia ${word.day_number} de ${word.path} chama content/words/${word.path}/${String(word.day_number).padStart(2, "0")}.yaml`, "path"));
        model.words.set(key, { file: path, value: word });
      }
    } else if (dir === "content/stories") addBlock("story", path, validate(storySchema, path, data, issues));
    else if (dir === "content/practices") addBlock("practice", path, validate(practiceSchema, path, data, issues));
    else if (dir === "content/close-day") addBlock("close_day", path, validate(closeDaySchema, path, data, issues));
    else if (dir === "content/jewish/blocks") addBlock("jewish_block", path, validate(jewishBlockSchema, path, data, issues));
    else if (dir === "content/circles") {
      const circle = validate(circleSchema, path, data, issues);
      if (circle) model.circles.set(circle.id, { file: path, value: circle });
    } else if (dir === "content/paths") {
      const value = validate(pathSchema, path, data, issues);
      if (value) {
        if (model.paths.has(value.code)) issues.push(error(path, "RF-36", `código de Trilha repetido: ${value.code}`, "code"));
        model.paths.set(value.code, { file: path, value });
      }
    } else if (dir === "content/treasures") {
      const value = validate(treasureSchema, path, data, issues);
      if (value) {
        if (model.treasures.has(value.id)) issues.push(error(path, "RN-115", `id de Tesouro repetido: ${value.id}`, "id"));
        else if (path !== `content/treasures/${value.id}.yaml`) issues.push(error(path, "RF-36", `o arquivo do Tesouro ${value.id} chama content/treasures/${value.id}.yaml`, "id"));
        model.treasures.set(value.id, { file: path, value });
      }
    } else if (dir === "content/guides") {
      const value = validate(guideSchema, path, data, issues);
      if (value) {
        if (model.guides.has(value.code)) issues.push(error(path, "RN-120", `código de Guia repetido: ${value.code}`, "code"));
        else if (path !== `content/guides/${value.code}.yaml`) issues.push(error(path, "RF-36", `o arquivo do Guia ${value.code} chama content/guides/${value.code}.yaml`, "code"));
        model.guides.set(value.code, { file: path, value });
      }
    } else if (dir === "content/figures") {
      const value = validate(figureSchema, path, data, issues);
      if (value) {
        if (model.figures.has(value.id)) issues.push(error(path, "RN-168", `figura repetida: ${value.id}`, "id"));
        else if (path !== `content/figures/${value.id}.yaml`) issues.push(error(path, "RF-36", `o arquivo da figura ${value.id} chama content/figures/${value.id}.yaml`, "id"));
        model.figures.set(value.id, { file: path, value });
      }
    } else if (dir === "content/encounters") {
      const value = validate(encounterSchema, path, data, issues);
      if (value) {
        if (model.encounters.has(value.figure)) issues.push(error(path, "RN-167", `uma pessoa, uma figura: já existe Encontro de ${value.figure}`, "figure"));
        else if (path !== `content/encounters/${value.figure}.yaml`) issues.push(error(path, "RF-36", `o arquivo do Encontro chama content/encounters/${value.figure}.yaml`, "figure"));
        model.encounters.set(value.figure, { file: path, value });
      }
    } else if (dir === "content/sources") {
      const source = validate(sourceSchema, path, data, issues);
      if (source) model.sources.set(source.code, source);
    } else if (dir === "content/approvals") {
      const approvals = validate(approvalsSchema, path, data, issues);
      if (approvals) model.approvals.push(approvals);
    } else {
      issues.push(error(path, "RF-36", "arquivo desconhecido em content/: não há schema para ele e ele não seria validado"));
    }
  }

  for (const [path, name] of Object.entries(SINGLETONS)) {
    if (!files.some((file) => file.path === path)) issues.push(error(path, "RF-36", `arquivo obrigatório ausente (${name})`));
  }
  if (model.paths.size === 0) issues.push(error("content/paths", "RF-36", "falta a Trilha (content/paths/*.yaml)"));
  return model;
}

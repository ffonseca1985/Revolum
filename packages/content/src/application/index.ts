import { parse } from "yaml";
import {
  buildPacks,
  checkContent,
  guideArtIssues,
  svgArtIssues,
  type ArtSource,
  type BuiltArt,
  hasErrors,
  planImport,
  type BuiltGuide,
  type BuiltEncounters,
  type BuiltPack,
  type BuiltTreasure,
  type CheckResult,
  type Issue,
  type PackManifest,
  type ParsedFile,
  type UiSourceFile,
} from "../domain/index.ts";
import { error } from "../domain/issues.ts";
import type { ContentImportStore } from "../ports/index.ts";

/** Use cases of @evolum/content. They depend only on ./domain and ./ports; scripts do the file I/O. */

/** A file read from disk: path relative to the repository root, and its text. */
export interface TextFile {
  readonly path: string;
  readonly text: string;
}

/** Parses YAML and JSON files of content/. A file that does not parse becomes an issue and is left out. */
export function parseContentFiles(files: readonly TextFile[]): { parsed: ParsedFile[]; issues: Issue[] } {
  const parsed: ParsedFile[] = [];
  const issues: Issue[] = [];
  for (const { path, text } of files) {
    try {
      if (path.endsWith(".json")) parsed.push({ path, data: JSON.parse(text) as unknown });
      else if (/\.ya?ml$/.test(path)) parsed.push({ path, data: parse(text) as unknown });
      else issues.push(error(path, "RF-36", "formato não reconhecido em content/: use YAML"));
    } catch (cause) {
      issues.push(error(path, "schema", `não foi possível ler o arquivo: ${cause instanceof Error ? cause.message.split("\n")[0] : String(cause)}`));
    }
  }
  return { parsed, issues };
}

export interface ContentRunInput {
  readonly content: readonly TextFile[];
  readonly ui: readonly UiSourceFile[];
  readonly today: string;
  readonly contentChanged: boolean;
  /** Files of content/art/ (J7b). When given, the Guia poses and the SVG rules are checked and the poses are built. */
  readonly art?: readonly ArtSource[];
}

/** `pnpm content:check`. */
export function runContentCheck(input: ContentRunInput): CheckResult {
  const { parsed, issues } = parseContentFiles(input.content);
  const result = checkContent({ files: parsed, ui: input.ui, today: input.today, contentChanged: input.contentChanged });
  const art = input.art ? [...svgArtIssues(input.art), ...guideArtIssues([...result.model.guides.values()], input.art)] : [];
  return { ...result, issues: [...issues, ...result.issues, ...art] };
}

export interface ContentBuildResult {
  readonly issues: Issue[];
  readonly packs: BuiltPack[];
  /** Tesouro packs, written next to the Day packs as /packs/{content_hash}.json (J6). */
  readonly treasures: BuiltTreasure[];
  /** Guia packs, written next to the others (J7, RF-46). */
  readonly guides: BuiltGuide[];
  /** Guia poses, written as /packs/{content_hash}.svg and listed in manifest.art (J7b). */
  readonly art: BuiltArt[];
  /** Encontros pack (RN-167, Revisão 3.2.1), or null when no saying is publishable. */
  readonly encounters: BuiltEncounters | null;
  readonly manifest: PackManifest | null;
}

/**
 * `pnpm content:build`. Runs the check first; any error stops the build. Production (`includeDraft: false`)
 * publishes only signed `published` blocks; preview (`includeDraft: true`, RF-37) includes drafts.
 */
export function runContentBuild(input: ContentRunInput & { readonly includeDraft: boolean }): ContentBuildResult {
  const check = runContentCheck(input);
  if (hasErrors(check.issues)) return { issues: check.issues, packs: [], treasures: [], guides: [], art: [], encounters: null, manifest: null };
  const { packs, treasures, guides, art, encounters, manifest } = buildPacks(
    check.model,
    { includeDraft: input.includeDraft, forgivenessEnabled: check.model.config?.forgiveness_enabled ?? false },
    input.art,
  );
  return { issues: check.issues, packs, treasures, guides, art, encounters, manifest };
}

/**
 * `pnpm content:import`: writes the published catalog to the `content` schema, idempotent by content hash
 * (RF-36 CA2). Returns how many lesson versions were inserted and skipped.
 */
export async function importContent(
  check: CheckResult,
  store: ContentImportStore,
  options: { readonly includeDraft: boolean },
): Promise<{ inserted: number; skipped: number }> {
  if (hasErrors(check.issues)) throw new Error("content:check tem erros; nada foi importado");
  const plan = planImport(check.model, { includeDraft: options.includeDraft, forgivenessEnabled: check.model.config?.forgiveness_enabled ?? false });
  for (const path of plan.paths) await store.upsertPath(path);
  await store.upsertCompetencies(plan.competencies);
  await store.insertMissingTemplates(plan.templates);
  let inserted = 0;
  let skipped = 0;
  for (const lesson of plan.lessons) {
    if (await store.lessonVersionExists({ path_code: lesson.path_code, day_number: lesson.day_number, content_hash: lesson.content_hash })) {
      skipped++;
      continue;
    }
    await store.insertLessonVersion(lesson);
    inserted++;
  }
  return { inserted, skipped };
}

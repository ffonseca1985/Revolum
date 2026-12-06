import { error, warning, type Issue } from "./issues.ts";
import type { ContentModel, Located, ParsedFile } from "./model.ts";
import { optionalBlockKey } from "./model.ts";
import { collectReferences } from "./references.ts";
import type { LessonDay, Reviewer } from "./schemas.ts";
import { isSigned } from "./signatures.ts";
import { SEFIROT_NODES, SEFIROT_RELATIONS } from "./vocabulary.ts";

/**
 * Cabala rules of §6.10 that read the content model (RN-80 to RN-83, RN-89 references, RN-93). The term rules
 * (RN-86 to RN-88, RN-89 terms, RN-94) live in content/lint/terms.yaml and run in the term lint.
 */

/** RN-80, RN-81, RN-83 on the raw files, so the message names the rule and not just the schema. */
export function sefirotLinkIssues(files: readonly ParsedFile[]): Issue[] {
  const issues: Issue[] = [];
  for (const { path, data } of files) {
    if (data === null || typeof data !== "object" || !("sefirot_link" in data)) continue;
    const record = data as Record<string, unknown>;
    const link = record.sefirot_link as Record<string, unknown> | null;
    const isEthosLesson = path.startsWith("content/days/") && record.kind === "lesson" && record.regime === "ethos";
    if (!isEthosLesson) {
      issues.push(error(path, "RN-81", "sefirot_link só é aceito em Lição de regime ethos (nunca em techne, pratica_fe, História ou outro bloco)", "sefirot_link"));
    } else if (collectReferences(record.references).length > 0) {
      issues.push(error(path, "RN-81", "sefirot_link não é aceito em bloco que cita texto bíblico", "sefirot_link"));
    }
    if (!link || typeof link !== "object") continue;
    if (!(SEFIROT_NODES as readonly unknown[]).includes(link.node)) {
      issues.push(error(path, "RN-80", `nó "${String(link.node)}" fora da lista fechada (${SEFIROT_NODES.join(", ")}); não há nó para Sefirá lateral sozinha nem para keter`, "sefirot_link.node"));
    }
    if (!(SEFIROT_RELATIONS as readonly unknown[]).includes(link.relation)) {
      issues.push(error(path, "RN-83", `relação "${String(link.relation)}" não existe; use inspira ou analogia_parcial (nunca equivale_a)`, "sefirot_link.relation"));
    }
  }
  return issues;
}

/** RN-82: a lesson with `sefirot_link` has its Jewish tradition block as the optional block of the Day. */
export function jewishBlockIssues(day: Located<LessonDay>, model: ContentModel): Issue[] {
  const { file, value: lesson } = day;
  if (!lesson.sefirot_link) return [];
  const ref = lesson.optional_block;
  const block = ref?.kind === "jewish_block" ? model.optionalBlocks.get(optionalBlockKey("jewish_block", ref.ref))?.value : undefined;
  if (!block || block.kind !== "jewish_block") {
    return [error(file, "RN-82", "Lição com sefirot_link precisa de um Bloco da tradição judaica como Bloco opcional do Dia", "optional_block")];
  }
  const jewishFile = model.optionalBlocks.get(optionalBlockKey("jewish_block", block.block.id))!.file;
  const issues: Issue[] = [];
  if (block.block.node !== lesson.sefirot_link.node) {
    issues.push(error(jewishFile, "RN-82", `o Bloco trata do nó ${block.block.node}, mas a Lição liga ${lesson.sefirot_link.node}`, "node"));
  }
  const required = ["jewish", "biblical_evangelical", "plain_language", ...(block.block.node === "chesed_gevurah" ? ["mental_health"] : [])];
  for (const domain of required) {
    if (!block.block.review_domains.includes(domain as never)) {
      issues.push(error(jewishFile, "RN-82", `o Bloco da tradição judaica precisa do domínio ${domain}${domain === "mental_health" ? " (\"limite\" pode justificar severidade ou abuso)" : ""}`, "review_domains"));
    }
  }
  return issues;
}

/** RN-89: no New Testament book in content/jewish/**. */
export function jewishReferenceIssues(files: readonly ParsedFile[], model: ContentModel): Issue[] {
  const nt = new Set((model.books?.books ?? []).filter((book) => book.testament === "NT").map((book) => book.code));
  return files
    .filter((file) => file.path.startsWith("content/jewish/"))
    .flatMap(({ path, data }) =>
      collectReferences(data)
        .filter((reference) => nt.has(reference.book))
        .map((reference) => error(path, "RN-89", `a fonte judaica fala por si: referência ao Novo Testamento (${reference.book} ${reference.chapter}) não é aceita`, "references")),
    );
}

/**
 * RN-93: the flag turns on in production only if every Jewish tradition block is signed by `jewish`.
 * Returns the effective value and a warning when the configured flag cannot be honored.
 */
export function effectiveSefirotMap(model: ContentModel, reviewers: readonly Reviewer[]): { enabled: boolean; issues: Issue[] } {
  if (!model.config?.sefirot_map) return { enabled: false, issues: [] };
  const unsigned = [...model.optionalBlocks.values()].filter(
    (located) => located.value.kind === "jewish_block" && !(located.value.block.status === "published" && isSigned(located.value.block, reviewers)),
  );
  if (unsigned.length === 0) return { enabled: true, issues: [] };
  return {
    enabled: false,
    issues: unsigned.map((located) => warning(located.file, "RN-93", "bloco sem assinatura jewish válida: a flag sefirot_map fica desligada em produção")),
  };
}

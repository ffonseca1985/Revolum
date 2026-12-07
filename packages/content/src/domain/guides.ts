import { isForgivenessDay } from "./forgiveness.ts";
import { error, type Issue } from "./issues.ts";
import { optionalBlockKey, type ContentModel, type Located } from "./model.ts";
import type { Guide, GuideLine, GuideTerms, LessonDay } from "./schemas.ts";
import { isPublishable } from "./signatures.ts";
import { normalize, phraseRegex } from "./terms.ts";
import { GUIDE_CODES } from "./vocabulary.ts";

/**
 * Guias and their lines (RN-120 to RN-122, RN-142, I42, I43). Each failure names its rule, so every rule has a fixture.
 */

const ALLOWED: readonly string[] = GUIDE_CODES;
/** Quotation marks of a quoted text: straight, curly and angle quotes (I42: quoted text of a real person needs `reference`). */
const QUOTED = /["“”«»]/;

/** I43: why a Day may not have a Guia, or undefined. The Guia stays out of faith, sensitive content and Protocolo P. */
function sensitiveReason(day: LessonDay, model: ContentModel): string | undefined {
  if (day.confessional) return "Dia confessional (Camada de fé)";
  if (day.sensitive_flags.length > 0) return "Dia com sensitive_flags (crise, violência, luto e outros temas de cuidado)";
  if (day.content_warning) return "Dia com content_warning";
  if (day.safety_gate) return "Dia com Portão de segurança (Protocolo P)";
  const mission = model.missions.get(day.mission)?.value;
  const ref = day.optional_block;
  const optional = ref ? model.optionalBlocks.get(optionalBlockKey(ref.kind, ref.ref))?.value : undefined;
  if (isForgivenessDay(day, mission, optional)) return "Dia de perdão (Protocolo P)";
  return undefined;
}

function guideFileIssues({ file, value }: Located<Guide>): Issue[] {
  const issues: Issue[] = [];
  if (!ALLOWED.includes(value.code)) {
    issues.push(error(file, "RN-122", `Guia fora do elenco: ${value.code}. Só Pitágoras, Sócrates e o Protagonista (${ALLOWED.join(", ")})`, "code"));
  }
  if (value.existed && !value.review_domains.includes("history")) {
    issues.push(error(file, "RN-54", "falta o domínio history exigido para Guia que existiu", "review_domains"));
  }
  return issues;
}

/** Rules on one line of a Day. `adultOnly`: the Trilha's audience is exactly [adult]. */
function lineIssues(file: string, field: string, line: GuideLine, guide: Guide | undefined, adultOnly: boolean): Issue[] {
  const issues: Issue[] = [];
  const at = (rule: string, message: string, sub?: string) => issues.push(error(file, rule, message, sub ? `${field}.${sub}` : field));
  if (!ALLOWED.includes(line.guide)) {
    at("RN-122", `Guia fora do elenco: ${line.guide}. Só Pitágoras, Sócrates e o Protagonista`, "guide");
    return issues;
  }
  if (!guide) {
    at("RN-120", `Guia não encontrado: ${line.guide} (content/guides/${line.guide}.yaml)`, "guide");
    return issues;
  }
  if (line.speech_kind === "source" && !line.reference) at("RN-120", "fala source exige reference (obra e passo)", "reference");
  if (line.speech_kind === "biographical" && !line.fact_ref) at("RN-120", "fala biographical exige fact_ref", "fact_ref");
  if (line.speech_kind === "imagined") {
    if (!guide.imagined_allowed) at("RN-120", `fala imagined exige imagined_allowed: true no Guia ${guide.code}`, "speech_kind");
    if (line.reference) at("I42", "fala imagined nunca traz reference: não é citação", "reference");
    if (adultOnly) at("RN-120", "na Trilha só de adultos o Guia fala só source ou biographical, nunca imagined (P1-8)", "speech_kind");
  }
  if (!guide.existed && line.speech_kind !== "imagined") {
    at("RN-120", `${guide.name} não existiu: só fala imagined (I42)`, "speech_kind");
  }
  if (guide.existed && QUOTED.test(line.text) && !line.reference) {
    at("I42", "texto entre aspas em fala de pessoa real exige reference", "text");
  }
  return issues;
}

/** RN-121 and RN-142: forbidden words in the lines; an entry with `guides` applies only to those Guias. */
function termIssues(file: string, field: string, line: GuideLine, terms: GuideTerms): Issue[] {
  const text = normalize(line.text);
  const issues: Issue[] = [];
  for (const entry of terms.terms) {
    if (entry.guides && !entry.guides.includes(line.guide)) continue;
    const hit = entry.patterns.find((pattern) => phraseRegex(pattern).test(text));
    if (hit) issues.push(error(file, entry.rule, `${entry.message}: "${hit}"`, `${field}.text`));
  }
  return issues;
}

/** Every rule of the Guias over the model. */
export function guideIssues(model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  for (const located of model.guides.values()) issues.push(...guideFileIssues(located));

  for (const { file, value } of model.paths.values()) {
    if (value.guide && !model.guides.has(value.guide)) {
      const rule = ALLOWED.includes(value.guide) ? "RN-120" : "RN-122";
      issues.push(error(file, rule, `Guia da Trilha não encontrado no elenco: ${value.guide} (content/guides/${value.guide}.yaml)`, "guide"));
    }
  }

  for (const { file, value: day } of model.days) {
    if (day.kind !== "lesson" || !day.guide_lines) continue;
    const reason = sensitiveReason(day, model);
    if (reason) {
      issues.push(error(file, "I43", `o Guia não aparece em ${reason}: tire guide_lines`, "guide_lines"));
      continue;
    }
    const adultOnly = model.paths.get(day.path)?.value.audience.every((band) => band === "adult") ?? false;
    let needsHistory = false;
    day.guide_lines.forEach((line, index) => {
      const field = `guide_lines.${index}`;
      const guide = model.guides.get(line.guide)?.value;
      issues.push(...lineIssues(file, field, line, guide, adultOnly));
      if (model.guideTerms) issues.push(...termIssues(file, field, line, model.guideTerms.value));
      if (guide?.existed) needsHistory = true;
      if (guide && day.status === "published" && !isPublishable(guide, model.reviewers)) {
        issues.push(error(file, "RN-120", `Dia publicado com fala de Guia não publicado: ${guide.code}`, `${field}.guide`));
      }
    });
    if (needsHistory && !day.review_domains.includes("history")) {
      issues.push(error(file, "RN-54", "falta o domínio history exigido para fala de Guia que existiu", "review_domains"));
    }
  }
  return issues;
}

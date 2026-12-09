import { error, type Issue } from "./issues.ts";
import type { ContentModel } from "./model.ts";
import type { ReviewDomain } from "./vocabulary.ts";

/**
 * Encontros no planeta (RF-67, RN-167, RN-168; Revisão 3.2.1, faixa P2, J7b).
 * - the figure exists and its tradition is the Encontro's kind;
 * - `source` needs the work and passage; `imagined` only for a philosopher that is a Guia with imagined_allowed (RN-120);
 * - a figure of faith (`biblia`, `judaica`) has a context line on every saying, only adult audience while the faith of
 *   minors is off (I53, RF-67 CA1), and the minimum review domains (judaica under Veto of `jewish`; DF-2 asks the
 *   evangelical Revisor too, IM-17);
 * - "Para levar" never asks to mark, count or come back to the app (RN-167 lint, I46).
 */
const TAKE_TERMS = /\b(marque|registre|anote no app|volte amanh[ãa]|conte quantos|pontos?)\b/i;
const MIN_DOMAINS: Record<string, readonly ReviewDomain[]> = {
  filosofia: ["plain_language"],
  biblia: ["biblical_evangelical", "plain_language"],
  judaica: ["jewish", "biblical_evangelical", "plain_language"],
};
const words = (text: string) => text.trim().split(/\s+/).length;

export function encounterIssues(model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  for (const { file, value: enc } of model.encounters.values()) {
    const figure = model.figures.get(enc.figure)?.value;
    if (!figure) {
      issues.push(error(file, "RN-168", `figura não encontrada: content/figures/${enc.figure}.yaml`, "figure"));
      continue;
    }
    if (figure.tradition !== enc.kind) issues.push(error(file, "RN-167", `o Encontro é ${enc.kind}, mas a figura é ${figure.tradition}`, "kind"));
    const faith = enc.kind !== "filosofia";
    if (faith && enc.audience.some((band) => band !== "adult")) {
      issues.push(error(file, "I53", "Encontro de fé só com audience [adult] enquanto a fé do menor estiver desligada (RF-67 CA1)", "audience"));
    }
    enc.sayings.forEach((saying, i) => {
      const at = (rule: string, message: string, field: string) => issues.push(error(file, rule, message, `sayings.${i}.${field}`));
      if (!saying.id.startsWith(`${enc.figure}-`)) at("RN-167", `o id do dito começa com ${enc.figure}-`, "id");
      if (saying.speech_kind === "source" && !saying.reference) at("RN-167", "dito source precisa de reference (obra e passo)", "reference");
      if (saying.speech_kind === "imagined") {
        const guide = figure.guide ? model.guides.get(figure.guide)?.value : undefined;
        if (faith) at("I59", "figura de fé nunca tem fala imaginada: só o próprio dito, recontado, com a fonte", "speech_kind");
        else if (!guide?.imagined_allowed) at("RN-120", "fala imaginada só de filósofo que é Guia com imagined_allowed", "speech_kind");
      }
      if (faith && !saying.context_line) at("RN-167", "dito de fé precisa de context_line", "context_line");
      if (words(saying.text) > 25) at("RN-167", "dito com mais de 25 palavras", "text");
      if (words(saying.take) > 15) at("RN-167", "'Para levar' com mais de 15 palavras", "take");
      if (TAKE_TERMS.test(saying.take)) at("I46", "'Para levar' é uma ação fora da tela: nada de marcar, contar ou voltar ao app", "take");
      for (const domain of MIN_DOMAINS[enc.kind] ?? []) {
        if (!saying.review_domains.includes(domain)) at("RN-167", `falta o domínio de revisão ${domain}`, "review_domains");
      }
    });
  }
  return issues;
}

import { templateAudience } from "@evolum/items";
import { error, type Issue } from "./issues.ts";
import type { ContentModel } from "./model.ts";
import { DEFAULT_PATH_CODE, type AgeBand } from "./vocabulary.ts";

/** How a Faixa reads in a message (RN-126: the button of child_6_9 says "De 8 a 9 anos"). */
const BAND_LABEL: Record<AgeBand, string> = {
  child_6_9: "8 e 9 anos",
  child_10_12: "10 a 12 anos",
  teen_13_17: "13 a 17 anos",
  adult: "adulto",
};

/**
 * RN-128 (line "Template") and RN-137: every generated slot of a Day uses a Template version whose `audience` (from
 * the registry of @evolum/items) contains every Faixa of its Trilha (⊇). Slots `pre` and `post` too (p adendo-2 §4.4).
 * A retired version declares no Faixa, so any Day that uses it fails here as well (RN-34b).
 */
export function templateAudienceIssues(model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  for (const { file, value: day } of model.days) {
    const path = model.paths.get(day.path)?.value;
    if (!path || day.kind !== "lesson") continue;
    day.items.forEach((item, index) => {
      if (item.source !== "template") return;
      const served = templateAudience(item.template.code, item.template.version);
      if (served === undefined) return; // unknown version: RN-34a reports it.
      const missing = path.audience.filter((band) => !served.includes(band));
      if (missing.length === 0) return;
      issues.push(
        error(
          file,
          "RN-128",
          `${item.template.code} versão ${item.template.version} não serve a todas as Faixas da Trilha ${path.code}: falta ${missing.map((b) => `${b} (${BAND_LABEL[b]})`).join(", ")}. Use um Template que sirva a todas, ou crie outra Trilha`,
          `items.${index}.template`,
        ),
      );
    });
  }
  return issues;
}

/** RF-34 CA4: slots `pre` and `post` exist only in the Trilha of the pre-test, `renovar-a-mente`. */
export function assessmentPathIssues(model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  for (const { file, value: day } of model.days) {
    if (day.kind !== "lesson" || day.path === DEFAULT_PATH_CODE) continue;
    day.items.forEach((item, index) => {
      const role = item.assessment_role ?? "none";
      if (role === "none") return;
      issues.push(
        error(file, "RF-34", `o pré e o pós-teste ficam só em ${DEFAULT_PATH_CODE}: a Trilha ${day.path} não tem slot ${role}`, `items.${index}.assessment_role`),
      );
    });
  }
  return issues;
}

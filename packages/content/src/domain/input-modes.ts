import { error, type Issue } from "./issues.ts";
import { templateKey, type ContentModel } from "./model.ts";

/**
 * RN-163 (Revisão 3.2.1, RF-64): a dynamic answer mode (`number_line`, `money`) only on a numeric Template Item whose
 * Template declares it in content/templates/meta.yaml, and never in a measuring slot (`assessment_role` pre or post),
 * so the pre-test of Day 1 stays on the keypad (RF-64 CA2).
 */
export function inputModeIssues(model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  for (const { file, value: day } of model.days) {
    if (day.kind !== "lesson") continue;
    day.items.forEach((item, index) => {
      const mode = item.input_mode;
      if (!mode || mode === "keypad") return;
      const field = `items.${index}.input_mode`;
      if (item.item_type !== "numeric") issues.push(error(file, "RN-163", "input_mode só em Item numérico", field));
      if (item.assessment_role && item.assessment_role !== "none") {
        issues.push(error(file, "RN-163", "slot de medida (pré ou pós-teste) fica sempre no teclado", field));
      }
      if (item.source !== "template") {
        issues.push(error(file, "RN-163", "input_mode só em Item de Template", field));
        return;
      }
      const meta = model.templates.get(templateKey(item.template.code, item.template.version))?.value;
      if (!meta?.input_modes?.includes(mode)) {
        issues.push(error(file, "RN-163", `o Template ${item.template.code} não declara input_modes: [${mode}] em content/templates/meta.yaml`, field));
      }
    });
  }
  return issues;
}

/**
 * `pnpm content:import` (RF-36): writes the published catalog to the `content` schema, idempotent by content
 * hash (RF-36 CA2), with `lesson_version.sensitive_topic`. Nothing of the Sefirot, stories or Protocolo P
 * screens is imported (RN-84, §7.1).
 *
 * TODO(E2): the Drizzle adapter of ContentImportStore (packages/content/src/infra) does not exist yet. Until it
 * does, only `--dry-run` works: it prints what would be written. Then: build the store with
 * createContentRepositories(db) from @evolum/content/composition and call importContent(check, store, ...).
 */
import { runContentCheck } from "@evolum/content";
import { hasErrors, planImport } from "@evolum/content/domain";
import { contentChanged, readContent, readUi, report, today } from "./content-io.ts";

const argv = process.argv.slice(2);
const includeDraft = argv.includes("--include-draft");
const check = runContentCheck({ content: readContent(), ui: readUi(), today: today(), contentChanged: contentChanged(argv) });
report(check.issues);
if (hasErrors(check.issues)) process.exit(1);

const plan = planImport(check.model, { includeDraft, forgivenessEnabled: check.model.config?.forgiveness_enabled ?? false });
if (!argv.includes("--dry-run")) {
  console.error("content:import: o adaptador do banco (E2) ainda não existe. Use --dry-run para ver o que seria importado.");
  process.exit(1);
}
console.log(JSON.stringify(plan, null, 2));
console.log(`Simulação: ${plan.lessons.length} versão(ões) de Lição, ${plan.competencies.length} Competência(s), ${plan.templates.length} Template(s).`);

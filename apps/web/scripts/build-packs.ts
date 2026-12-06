/**
 * Generates the packs before `next dev` and `next build` (RF-36, RF-37). Drafts enter only preview builds:
 * `--preview` (used by `pnpm dev`), a Vercel preview or development deploy, or EVOLUM_INCLUDE_DRAFT=1 (CI E2E).
 * Anything else, a Vercel production deploy included, is a production build: no draft ever.
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { includeDraft } from "./pack-mode.ts";

const script = path.resolve(import.meta.dirname, "../../../scripts/content-build.ts");
const preview = includeDraft({ argv: process.argv.slice(2), env: process.env });
const result = spawnSync(process.execPath, [script, ...(preview ? ["--include-draft"] : [])], { stdio: "inherit" });
process.exit(result.status ?? 1);

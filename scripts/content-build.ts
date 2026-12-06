/**
 * `pnpm content:build` (RF-36, §7.3): writes apps/web/public/packs/{content_hash}.json and manifest.json.
 * Production publishes only `published` blocks with valid signatures. `--include-draft` is for preview builds
 * only (RF-37): drafts go in, marked `draft: true`. The folder is emptied first, so no draft from an earlier
 * preview run survives in a production build. `--out=<dir>` changes the folder (tests).
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { runContentBuild } from "@evolum/content";
import { canonicalJson } from "@evolum/content/domain";
import { contentChanged, readContent, readUi, REPO_ROOT, report, today } from "./content-io.ts";

const argv = process.argv.slice(2);
const includeDraft = argv.includes("--include-draft");
const out = path.resolve(REPO_ROOT, argv.find((arg) => arg.startsWith("--out="))?.slice(6) ?? "apps/web/public/packs");

const result = runContentBuild({ content: readContent(), ui: readUi(), today: today(), contentChanged: contentChanged(argv), includeDraft });
if (report(result.issues) || !result.manifest) {
  console.error("content:build parou: corrija os erros de content:check.");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
for (const file of readdirSync(out)) if (file.endsWith(".json")) rmSync(path.join(out, file));
for (const { content_hash, pack } of result.packs) writeFileSync(path.join(out, `${content_hash}.json`), canonicalJson(pack));
writeFileSync(path.join(out, "manifest.json"), `${JSON.stringify(result.manifest, null, 2)}\n`);
console.log(`${result.packs.length} pack(s) ${includeDraft ? "de preview (com draft)" : "de produção"} em ${path.relative(REPO_ROOT, out)}.`);

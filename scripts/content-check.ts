/**
 * `pnpm content:check` (RF-36): validates content/ against the Zod schemas and the publication rules of E4.
 * It also checks the Guia poses against content/art/guides/ and the SVG rules (J7b). Flags: --content-changed=false (RF-23 CA2: expired contacts only warn), --hashes (prints the block_hash of
 * every block, for Reviewers to sign).
 */
import { runContentCheck } from "@evolum/content";
import { blockHash } from "@evolum/content/domain";
import { contentChanged, readArtSources, readContent, readUi, report, signedBlocks, today } from "./content-io.ts";

const argv = process.argv.slice(2);
const result = runContentCheck({ content: readContent(), ui: readUi(), today: today(), contentChanged: contentChanged(argv), art: readArtSources() });

if (argv.includes("--hashes")) {
  for (const block of signedBlocks(result.model)) console.log(`${blockHash(block.value)}  ${block.label}`);
}

process.exitCode = report(result.issues) ? 1 : 0;

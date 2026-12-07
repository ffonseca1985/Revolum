/**
 * Art budget of RNF-01 (Revisão 3, J4), checked by `pnpm content:build` before the first piece of art exists.
 *
 * Layout of content/art/ (the J12 pipeline adds SVGO, hashes and the `art` manifest on top of it):
 * - content/art/paths/<path-code>/**   symbols and Region background of one Trilha;
 * - content/art/guides/<guide-code>/<pose>.<ext>   one file per Guia pose;
 * - content/art/LICENSES.md and README.md   documentation, not measured.
 *
 * A Trilha's art is its own folder plus every pose of its Guia (the `guide` field of content/paths/*.yaml).
 * Sizes are gzip bytes, measured by the caller; this module stays pure.
 */
import { error, type Issue } from "./issues.ts";

export const ART_ROOT = "content/art";
export const ART_BUDGET = {
  /** RNF-01: Guia, symbols and Region background of one Trilha, gzip. */
  pathBytes: 150 * 1024,
  /** RNF-01: one Guia pose, gzip. */
  poseBytes: 12 * 1024,
} as const;
const ART_EXTENSIONS = [".svg", ".webp", ".png", ".avif"] as const;

const DOCS = new Set([`${ART_ROOT}/LICENSES.md`, `${ART_ROOT}/README.md`]);

/** One art file: repository-relative path and its gzip size in bytes. */
export interface ArtFile {
  readonly path: string;
  readonly gzipBytes: number;
}

const kb = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`;

/** RNF-01 art budget. `pathGuides` maps a Trilha code to its Guia code, when it has one. */
export function checkArtBudget(files: readonly ArtFile[], pathGuides: ReadonlyMap<string, string> = new Map()): Issue[] {
  const issues: Issue[] = [];
  const byPath = new Map<string, number>();
  const byGuide = new Map<string, number>();

  for (const file of files) {
    if (DOCS.has(file.path)) continue;
    const parts = file.path.split("/");
    const [, , kind, owner] = parts;
    const extension = file.path.slice(file.path.lastIndexOf("."));
    if (!file.path.startsWith(`${ART_ROOT}/`) || !owner || parts.length < 5 || (kind !== "paths" && kind !== "guides")) {
      issues.push(error(file.path, "RNF-01", "arquivo fora do layout de content/art/ (use paths/<trilha>/ ou guides/<guia>/<pose>)"));
      continue;
    }
    if (!(ART_EXTENSIONS as readonly string[]).includes(extension)) {
      issues.push(error(file.path, "RNF-01", `formato de arte não aceito (use ${ART_EXTENSIONS.join(", ")})`));
      continue;
    }
    if (kind === "guides") {
      if (parts.length !== 5) issues.push(error(file.path, "RNF-01", "pose de Guia fica direto em guides/<guia>/<pose>"));
      if (file.gzipBytes > ART_BUDGET.poseBytes) {
        issues.push(error(file.path, "RNF-01", `pose de Guia com ${kb(file.gzipBytes)} gzip; o limite é ${kb(ART_BUDGET.poseBytes)}`));
      }
      byGuide.set(owner, (byGuide.get(owner) ?? 0) + file.gzipBytes);
    } else {
      byPath.set(owner, (byPath.get(owner) ?? 0) + file.gzipBytes);
    }
  }

  const paths = new Set([...byPath.keys(), ...pathGuides.keys()]);
  for (const code of [...paths].sort()) {
    const guide = pathGuides.get(code);
    const total = (byPath.get(code) ?? 0) + (guide ? (byGuide.get(guide) ?? 0) : 0);
    if (total > ART_BUDGET.pathBytes) {
      const withGuide = guide ? ` (com o Guia ${guide})` : "";
      issues.push(
        error(`${ART_ROOT}/paths/${code}`, "RNF-01", `arte da Trilha${withGuide} com ${kb(total)} gzip; o limite é ${kb(ART_BUDGET.pathBytes)}`),
      );
    }
  }
  return issues;
}

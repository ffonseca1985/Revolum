/**
 * Art budget of RNF-01 (Revisão 3, J4), checked by `pnpm content:build` before the first piece of art exists.
 *
 * Layout of content/art/ (J7b serves the Guia poses by hash through manifest.art; J12 adds SVGO and the rest):
 * - content/art/paths/<path-code>/**   symbols and Region background of one Trilha;
 * - content/art/guides/<guide-code>/<pose>.<ext>   one file per Guia pose;
 * - content/art/LICENSES.md and README.md   documentation, not measured.
 *
 * A Trilha's art is its own folder plus every pose of its Guia (the `guide` field of content/paths/*.yaml).
 * Sizes are gzip bytes, measured by the caller; this module stays pure.
 */
import { error, type Issue } from "./issues.ts";
import type { Guide } from "./schemas.ts";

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

// ---------------------------------------------------------------- Guia poses (RN-120, J7b)

/** One file of content/art/ as the scripts read it: repository-relative path, and its text when it is an SVG. */
export interface ArtSource {
  readonly path: string;
  /** UTF-8 text of an `.svg`; null for any other format. */
  readonly text: string | null;
}

/** Art id of manifest.art: the path under content/art/ without the extension ("guides/pitagoras/neutral"). */
export function artIdOf(path: string): string {
  const rel = path.startsWith(`${ART_ROOT}/`) ? path.slice(ART_ROOT.length + 1) : path;
  const dot = rel.lastIndexOf(".");
  return dot > rel.lastIndexOf("/") ? rel.slice(0, dot) : rel;
}

/** Art id of one Guia pose. Packs name art by this id; manifest.art maps it to the content hash (J12 layout). */
export const guidePoseArtId = (guide: string, pose: string) => `guides/${guide}/${pose}`;

/**
 * What an SVG of content/art/ may not carry. The art is a still picture shown by `<img>`: no script or handler; no
 * request to another address (I11: the file is the same for everybody and asks for nothing); no animation of its own,
 * because Modo calmo cannot stop it from outside (I28; the app moves the frame, never the file); no embedded raster.
 */
const SVG_FORBIDDEN: readonly { readonly pattern: RegExp; readonly rule: string; readonly message: string }[] = [
  { pattern: /<script\b|\son[a-z]+\s*=|javascript:/i, rule: "RN-139", message: "arte é imagem parada: sem script nem handler" },
  { pattern: /<foreignObject\b|<image\b|<iframe\b/i, rule: "RN-139", message: "arte em vetor: sem foreignObject, image nem iframe" },
  { pattern: /(?:href|src)\s*=\s*["'](?!#)|url\(\s*(?!["']?#)|@import/i, rule: "I11", message: "arte não aponta para fora do próprio arquivo (só #id)" },
  { pattern: /<animate|<set\b|@keyframes|\banimation\s*:|\btransition\s*:/i, rule: "I28", message: "arte sem animação própria: o Modo calmo não a desligaria" },
];

/** RN-139, I11, I28 over every SVG of content/art/. */
export function svgArtIssues(sources: readonly ArtSource[]): Issue[] {
  const issues: Issue[] = [];
  for (const { path, text } of sources) {
    if (text === null) continue;
    if (!/^\s*(?:<\?xml[^>]*>\s*)?<svg\b/.test(text)) issues.push(error(path, "RN-139", "arquivo .svg sem <svg> na raiz"));
    for (const { pattern, rule, message } of SVG_FORBIDDEN) if (pattern.test(text)) issues.push(error(path, rule, message));
  }
  return issues;
}

/**
 * RN-120: every pose of a Guia has its drawing in content/art/guides/<guia>/<pose>.svg, and every file there is a
 * declared pose of a Guia of content/guides/. A pose is vector (A2, RN-139): `.svg` only.
 */
export function guideArtIssues(guides: readonly { readonly file: string; readonly value: Guide }[], sources: readonly ArtSource[]): Issue[] {
  const issues: Issue[] = [];
  const files = new Set(sources.map((source) => source.path));
  const declared = new Set<string>();
  for (const { file, value } of guides) {
    value.poses.forEach((pose, index) => {
      const svg = `${ART_ROOT}/${guidePoseArtId(value.code, pose.id)}.svg`;
      declared.add(svg);
      if (!files.has(svg)) issues.push(error(file, "RN-120", `pose ${pose.id} sem desenho em ${svg}`, `poses.${index}`));
    });
  }
  for (const { path } of sources) {
    if (!path.startsWith(`${ART_ROOT}/guides/`) || declared.has(path)) continue;
    const message = path.endsWith(".svg") ? "desenho de Guia sem pose declarada em content/guides/" : "pose de Guia só em .svg (vetor, RN-139)";
    issues.push(error(path, "RN-120", message));
  }
  return issues;
}

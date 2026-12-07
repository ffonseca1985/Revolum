import { isRetired, listTemplates } from "@evolum/items";
import type { ReviewSource } from "./profile-db";

/** Current (not retired) version of a template code: the highest registered one, or undefined. */
function currentVersion(code: string): { readonly version: number; readonly level: string } | undefined {
  return listTemplates()
    .filter((t) => t.code === code && !isRetired(t.code, t.version))
    .sort((a, b) => b.version - a.version)[0];
}

const sourceKey = ({ item, origin_hash }: ReviewSource) =>
  item.source === "template" ? `${item.template.code}@${item.template.version}` : `${origin_hash}:${item.slot}`;

/**
 * RN-34b (IJ-12): Revisão and Praticar never generate a new Item from a retired Template version. A source kept on the
 * device before the version was retired (e.g. `mult_decomposicao@1` from an E6 Day 1) is read as the current version
 * of the same code; without one, it is left out. Read-time only: nothing on the device is rewritten, and old answers
 * keep their version for re-grading (RNF-16).
 */
export function liveReviewSources(sources: readonly ReviewSource[]): ReviewSource[] {
  const live = new Map<string, ReviewSource>();
  for (const source of sources) {
    const { item } = source;
    let current: ReviewSource | undefined = source;
    if (item.source === "template" && isRetired(item.template.code, item.template.version)) {
      const next = currentVersion(item.template.code);
      current = next ? { ...source, item: { ...item, template: { code: item.template.code, version: next.version, level: next.level } } } : undefined;
    }
    if (current && !live.has(sourceKey(current))) live.set(sourceKey(current), current);
  }
  return [...live.values()];
}

import type { ManifestPath, PackManifest } from "@evolum/content/domain";

/**
 * Reading of `/packs/manifest.json` (format 2, RN-113). Pure: shared by the app and the service worker. One manifest,
 * the same for every device: nothing here takes a profile, a preference or an age.
 */

/** A manifest of format 1 (one Trilha), still kept on a device that went offline before the update. */
interface ManifestV1 {
  readonly format: 1;
  readonly path: string;
  readonly draft: boolean;
  readonly days: Record<string, string>;
}

/** Day count of the only Trilha of format 1 (the pilot had 21 Days). */
const V1_DAY_COUNT = 21;

/** Accepts format 2 as is and lifts format 1 to format 2, so a Day kept before the update still opens (I4). */
export function normalizeManifest(raw: unknown): PackManifest | null {
  if (raw === null || typeof raw !== "object") return null;
  const value = raw as Partial<PackManifest> & Partial<ManifestV1> & { format?: number };
  if (value.format === 2 && value.paths) return value as PackManifest;
  if (value.format === 1 && typeof value.path === "string" && value.days) {
    const path: ManifestPath = {
      title: "",
      subject: "",
      audience: ["adult"],
      difficulty: 1,
      symbol: "",
      color: "",
      guide: null,
      day_count: V1_DAY_COUNT,
      segments: [],
      days: value.days,
    };
    return { format: 2, draft: value.draft ?? false, paths: { [value.path]: path }, treasures: {}, guides: {}, art: {} };
  }
  return null;
}

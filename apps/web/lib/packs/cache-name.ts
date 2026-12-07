/**
 * Cache Storage bucket of the packs and their manifest (RF-30), shared by the service worker and the app.
 * Separate from Serwist's precache, so an app update never deletes a pack already kept (CA3).
 */
export const PACK_CACHE = "evolum-packs-v1";
export const MANIFEST_URL = "/packs/manifest.json";
export const packUrl = (hash: string) => `/packs/${hash}.json`;
/** A Guia pose of manifest.art (J7b): an SVG named by its hash, next to the packs, cached the same way. */
export const artUrl = (hash: string) => `/packs/${hash}.svg`;

import { artUrl, PACK_CACHE } from "./cache-name";

/**
 * Art of manifest.art on the device (J7b: the Guia poses). Like a pack: named by hash, cache-first, kept in the packs'
 * Cache Storage, asked for without credentials (I11). The picture goes to `<img>` as an object URL, so the request
 * that showed it is the one made here, never one with the session cookie. Imported only by the lazy Guia chunk.
 */

const urls = new Map<string, Promise<string | null>>();

async function fetchArt(hash: string): Promise<string | null> {
  const url = artUrl(hash);
  const cache = typeof caches === "undefined" ? null : await caches.open(PACK_CACHE).catch(() => null);
  let response = await cache?.match(url).catch(() => undefined);
  if (!response) {
    response = await fetch(url, { credentials: "omit" });
    if (!response.ok) return null;
    await cache?.put(url, response.clone()).catch(() => undefined);
  }
  return URL.createObjectURL(await response.blob());
}

/** Object URL of one art file, or null offline before it was ever kept. Asked once per hash per page. */
export function loadArt(hash: string): Promise<string | null> {
  let url = urls.get(hash);
  if (!url) {
    url = fetchArt(hash).catch(() => null).then((src) => {
      if (!src) urls.delete(hash);
      return src;
    });
    urls.set(hash, url);
  }
  return url;
}

/// <reference lib="esnext" />
/// <reference lib="webworker" />
import { defaultCache } from "@serwist/turbopack/worker";
import type { PrecacheEntry, SerwistGlobalConfig } from "serwist";
import { Serwist } from "serwist";
import { MANIFEST_URL, PACK_CACHE, packUrl } from "./lib/packs/cache-name";
import { manifestPackHashes } from "./lib/packs/pack-hashes";

/*
 * Service worker (Serwist). Precaches the app shell: every static page of the shell, including the
 * help overlay that lives in its JavaScript (I10, RN-60), and the build's static assets.
 * Bundled by app/serwist/[path]/route.ts; type-checked by tsconfig.sw.json (webworker lib).
 *
 * Packs (RF-30, RN-113): on install, every published pack of every Trilha listed in /packs/manifest.json goes into its own cache, which no
 * update ever deletes (CA3). The app keeps that cache current too (lib/packs/pack-client.ts).
 */

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: ServiceWorkerGlobalScope;

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST ?? [],
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: defaultCache,
  fallbacks: {
    entries: [
      {
        url: "/offline",
        matcher({ request }) {
          return request.destination === "document";
        },
      },
    ],
  },
});

/** RF-30: keeps the manifest and every published pack. Without network the app fetches them later. */
async function keepPublishedPacks(): Promise<void> {
  try {
    const cache = await caches.open(PACK_CACHE);
    const response = await fetch(MANIFEST_URL, { credentials: "omit", cache: "no-cache" });
    if (!response.ok) return;
    const hashes = manifestPackHashes(await response.clone().json());
    await cache.put(MANIFEST_URL, response);
    await Promise.all(
      hashes.map(async (hash) => {
        const url = packUrl(hash);
        if (await cache.match(url)) return;
        const pack = await fetch(url, { credentials: "omit" });
        if (pack.ok) await cache.put(url, pack);
      }),
    );
  } catch {
    // Offline install: nothing to do.
  }
}

self.addEventListener("install", (event) => event.waitUntil(keepPublishedPacks()));

serwist.addEventListeners();

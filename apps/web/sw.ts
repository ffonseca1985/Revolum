/// <reference lib="esnext" />
/// <reference lib="webworker" />
import { defaultCache } from "@serwist/turbopack/worker";
import type { PrecacheEntry, SerwistGlobalConfig } from "serwist";
import { Serwist } from "serwist";

/*
 * Service worker (Serwist). Precaches the app shell: every static page of the shell, including the
 * help overlay that lives in its JavaScript (I10, RN-60), and the build's static assets.
 * Bundled by app/serwist/[path]/route.ts; type-checked by tsconfig.sw.json (webworker lib).
 *
 * TODO(E6): precache every published pack listed in /packs/manifest.json (RF-30); never delete opened packs.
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

serwist.addEventListeners();

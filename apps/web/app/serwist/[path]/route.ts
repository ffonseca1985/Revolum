import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createSerwistRoute } from "@serwist/turbopack";
import { DAY_ROUTES, dayHref } from "../../../lib/path/days";

/*
 * Builds and serves the service worker (`/serwist/sw.js`) at build time, with Serwist's Turbopack
 * integration (docs/adr/stack.md, "Offline"). Static route: generated once per build.
 */

// One revision per commit: every deploy refreshes the precached pages.
const revision = spawnSync("git", ["rev-parse", "HEAD"], { encoding: "utf-8" }).stdout?.trim() || randomUUID();

/** App shell pages precached on install, so they open offline (I10, RF-01 CA1, RF-30, RN-60). */
const SHELL_PAGES = ["/", "/today", "/learn", "/tree", "/me", "/offline", ...DAY_ROUTES.map(dayHref)];

export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } = createSerwistRoute({
  swSrc: "sw.ts",
  useNativeEsbuild: true,
  additionalPrecacheEntries: SHELL_PAGES.map((url) => ({ url, revision })),
  // Packs live in their own cache (sw.ts): Serwist's precache would delete an old pack on update (RF-30 CA3).
  globIgnores: ["public/packs/**"],
});

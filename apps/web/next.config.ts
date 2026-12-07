import { withSerwist } from "@serwist/turbopack";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Internal workspace packages export TypeScript source (Turborepo Just-in-Time packages).
  transpilePackages: ["@evolum/ui", "@evolum/items", "@evolum/learning", "@evolum/economy"],
  poweredByHeader: false,
  // Keep the local preview clear of the development badge over the learner navigation.
  devIndicators: false,
  // The repository's AGENTS.md is written by hand; `next dev` must not generate or rewrite it.
  agentRules: false,
  async headers() {
    return [
      {
        // The service worker controls the whole origin and must never be served stale.
        source: "/serwist/sw.js",
        headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }],
      },
    ];
  },
};

// withSerwist only marks esbuild as a server external package; the worker is built by app/serwist/[path]/route.ts.
export default withSerwist(nextConfig);

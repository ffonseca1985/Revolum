/**
 * Forbidden package lists, shared by ESLint, dependency-cruiser and tests/architecture.
 * Source: n-especificacao-implementacao.md, §8.1 ("Excluídos"), §8.9 and I15; Revisão 3, §9.1 rule 14 and RNF-18.
 */

/** I15: no LLM SDK anywhere; the product works without AI. */
export const LLM_SDK_PACKAGES = [
  "openai",
  "@anthropic-ai/*",
  "ai",
  "@ai-sdk/*",
  "langchain",
  "@langchain/*",
  "llamaindex",
  "@google/generative-ai",
  "@google/genai",
  "@google-cloud/vertexai",
  "@mistralai/*",
  "cohere-ai",
  "groq-sdk",
  "together-ai",
  "replicate",
  "ollama",
  "@huggingface/inference",
  "@aws-sdk/client-bedrock-runtime",
  "@azure/openai",
];

/** §8.1 "Excluídos": libraries left out of the MVP. */
export const EXCLUDED_PACKAGES = [
  "zustand",
  "@tanstack/react-query",
  "@tanstack/query-core",
  "next-intl",
  "motion",
  "framer-motion",
];

/** RNF-18 and §9.1 rule 14 (Revisão 3): no game engine nor animation library; motion is CSS, WAAPI and View Transitions. */
export const ANIMATION_ENGINE_PACKAGES = ["lottie-web", "@lottiefiles/*", "@rive-app/*", "pixi.js", "three", "phaser", "gsap"];

/**
 * Exceção aprovada pelo fundador em 24/12/2026 (rua 3D, docs/adr/arte-e-movimento.md): `three` stays forbidden
 * everywhere except this one file, and only apps/web may declare it. Everything else in ANIMATION_ENGINE_PACKAGES,
 * and `three` anywhere else, is still rejected.
 */
export const STREET_3D_PACKAGE = "three";
export const STREET_3D_FILE = "apps/web/lib/screens/street/gl.ts";
export const STREET_3D_MANIFEST = "apps/web/package.json";

/** §8.9 item 3: Sentry session replay is forbidden. */
export const SENTRY_REPLAY_PACKAGES = ["@sentry-internal/replay", "@sentry-internal/replay-canvas", "@sentry/replay"];
export const SENTRY_PACKAGES = ["@sentry/nextjs", "@sentry/browser", "@sentry/react", "@sentry/node", "@sentry/core"];
export const SENTRY_REPLAY_NAMES = ["replayIntegration", "replayCanvasIntegration", "Replay", "ReplayCanvas"];

/** §8.5 rule 7 and RN-90: modules that read the session on the server. */
export const SESSION_MODULE_PATTERNS = [
  "next/headers",
  "better-auth",
  "better-auth/*",
  "**/lib/auth",
  "**/lib/auth/**",
  "**/lib/session",
  "**/lib/session/**",
  "@/lib/auth",
  "@/lib/auth/*",
  "@/lib/session",
  "@/lib/session/*",
];

/** Domain packages: one PostgreSQL schema each, hexagonal layers. */
export const DOMAIN_PACKAGES = [
  "@evolum/identity",
  "@evolum/content",
  "@evolum/learning",
  "@evolum/economy",
  "@evolum/insights",
  "@evolum/worlds",
];

/** Every package forbidden anywhere in the repository. */
export const FORBIDDEN_PACKAGES = [...LLM_SDK_PACKAGES, ...EXCLUDED_PACKAGES, ...ANIMATION_ENGINE_PACKAGES, ...SENTRY_REPLAY_PACKAGES];

/** True when `name` matches a forbidden package (exact name or "@scope/*"). */
export function isForbiddenPackage(name) {
  return FORBIDDEN_PACKAGES.some((pattern) =>
    pattern.endsWith("/*") ? name.startsWith(pattern.slice(0, -1)) : name === pattern,
  );
}

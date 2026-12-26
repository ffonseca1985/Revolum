/**
 * Evolum boundaries: §8.5 of the specification, adapted to one package per bounded context with hexagonal
 * layers (founder's decision). Rules also cover paths that do not exist yet; they apply as soon as they do.
 * Paths are real paths: pnpm links workspace packages by symlink and the cruiser resolves them.
 */
const DOMAINS = "(identity|content|learning|economy|insights|worlds)";
const NODE_MODULE = (names) => [`node_modules/(${names})/`, `^(${names})(/|$)`];
const INFRA_MODULES = NODE_MODULE("next|drizzle-orm|drizzle-kit|pg|@neondatabase/serverless");
const SESSION_MODULES = ["^next/headers$", ...NODE_MODULE("better-auth"), "^apps/web/lib/(auth|session)(/|\\.|$)"];
const FORBIDDEN_PACKAGES = NODE_MODULE(
  [
    "openai",
    "ai",
    "@ai-sdk/[^/]+",
    "@anthropic-ai/[^/]+",
    "langchain",
    "@langchain/[^/]+",
    "llamaindex",
    "@google/generative-ai",
    "@google/genai",
    "@mistralai/[^/]+",
    "cohere-ai",
    "groq-sdk",
    "together-ai",
    "replicate",
    "ollama",
    "@huggingface/inference",
    "zustand",
    "@tanstack/react-query",
    "@tanstack/query-core",
    "next-intl",
    "motion",
    "framer-motion",
    // Revisão 3, §9.1 rule 14 and RNF-18: no game engine nor animation library.
    "lottie-web",
    "@lottiefiles/[^/]+",
    "@rive-app/[^/]+",
    "pixi\\.js",
    "phaser",
    "gsap",
    "@sentry-internal/replay",
    "@sentry-internal/replay-canvas",
    "@sentry/replay",
  ].join("|"),
);
/** Exceção aprovada pelo fundador em 24/12/2026 (rua 3D, docs/adr/arte-e-movimento.md): `three` only from this file. */
const STREET_3D_FILE = "^apps/web/lib/screens/street/gl\\.ts$";
/** §8.5 rule 12 (I43): screens that never import a Guia component. The folders that do not exist yet apply when they do. */
const GUIDE_FREE_SCREENS = [
  "^apps/web/lib/screens/help/",
  "^apps/web/lib/screens/check-in/",
  "^apps/web/lib/screens/practice/",
  "^apps/web/lib/screens/day/story-view\\.tsx$",
  "^apps/web/lib/screens/forgiveness/",
  "^apps/web/lib/screens/sefirot-map/",
  "^apps/web/lib/screens/tree-origin/",
];
/** Entry points apps may use: root, /domain, /ports, /composition. */
const APP_ENTRY_POINTS = "^packages/[^/]+/src/(index|domain/index|ports/index|composition)\\.tsx?$";
/** Entry points one domain may use in another: /ports and /composition only. */
const CROSS_DOMAIN_ENTRY_POINTS = "^packages/[^/]+/src/(ports/index|composition)\\.ts$";

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "forbidden-package",
      comment: "I15, §8.1, §8.9 and §9.1 rule 14 (Revisão 3): LLM SDK, excluded library, game engine or animation library, or Sentry session replay.",
      severity: "error",
      from: {},
      to: { path: FORBIDDEN_PACKAGES },
    },
    {
      name: "forbidden-package",
      comment: "§9.1 rule 14 and RNF-18: `three` is forbidden everywhere except the street's single entry file (founder's exception, 24/12/2026).",
      severity: "error",
      from: { pathNot: STREET_3D_FILE },
      to: { path: NODE_MODULE("three") },
    },
    {
      name: "domain-layer-is-pure",
      comment: "Boundary 1: src/domain imports only its own src/domain (and the pure @evolum/items library).",
      severity: "error",
      from: { path: `^packages/${DOMAINS}/src/domain/` },
      to: {
        path: [...INFRA_MODULES, "^packages/"],
        pathNot: ["^packages/$1/src/domain/", "^packages/items/src/index\\.ts$"],
      },
    },
    {
      name: "ports-and-application-without-infra",
      comment: "Hexagonal layers: ports and application depend only on domain and ports. No Drizzle types, no db, no infra, no composition.",
      severity: "error",
      from: { path: `^packages/${DOMAINS}/src/(ports|application)/` },
      to: { path: [...INFRA_MODULES, "^packages/db/", "^packages/$1/src/(infra/|composition\\.ts$)"] },
    },
    {
      name: "cross-domain-only-ports-or-composition",
      comment: "Boundary 2 and 4: another domain is reached only through /ports or /composition, never its application, infra or schema.",
      severity: "error",
      from: { path: `^packages/${DOMAINS}/` },
      to: { path: `^packages/${DOMAINS}/src/`, pathNot: ["^packages/$1/", CROSS_DOMAIN_ENTRY_POINTS] },
    },
    {
      name: "apps-only-public-entry-points",
      comment: "Apps use only the root, /domain, /ports and /composition of a package.",
      severity: "error",
      from: { path: "^apps/" },
      to: { path: `^packages/(${DOMAINS.slice(1, -1)}|items|db)/src/`, pathNot: [APP_ENTRY_POINTS] },
    },
    {
      name: "economy-without-content",
      comment: "Boundary 3: economy gets regime, activity_kind and confessional stamped on learning_event.",
      severity: "error",
      from: { path: "^packages/economy/" },
      to: { path: "^packages/content/" },
    },
    {
      name: "items-is-pure",
      comment: "@evolum/items is a pure library: no schema, no I/O, no framework, no other workspace package.",
      severity: "error",
      from: { path: "^packages/items/src/" },
      to: { path: [...INFRA_MODULES, "^packages/(?!items/)"] },
    },
    {
      name: "db-kernel-knows-no-domain",
      comment: "@evolum/db is the shared kernel: domains depend on it, never the reverse (it reads schema files by path).",
      severity: "error",
      from: { path: "^packages/db/" },
      to: { path: `^packages/(${DOMAINS.slice(1, -1)}|items|ui)/` },
    },
    {
      name: "device-uses-pure-learning-and-economy",
      comment:
        "§8.5 rule 6 and §8.8: outside app/api, apps/web uses learning/economy only through /domain (the same pure code as the server). Reimplementing those rules in apps/web is forbidden (PR review).",
      severity: "error",
      from: { path: "^apps/web/", pathNot: "^apps/web/app/api/" },
      to: { path: "^packages/(learning|economy)/src/", pathNot: "^packages/(learning|economy)/src/domain/index\\.ts$" },
    },
    {
      name: "xp-frozen",
      comment:
        "§9.1 rule 10, I48 and RN-135 item 1: XP is frozen. Only packages/economy reaches rewards.ts (applyReward, REWARD_RULES, DAILY_XP_CAP) and the XP schema, by any path, direct or through a re-export. See docs/adr/xp-congelado.md.",
      severity: "error",
      from: { path: "^(apps|packages)/", pathNot: "^packages/economy/" },
      to: { path: "^packages/economy/src/(domain/rewards|infra/schema)\\.ts$", reachable: true },
    },
    {
      name: "no-domain-folder-in-apps",
      comment: "§8.5 rule 6: apps/web has no domain folder of its own; rules live in the packages.",
      severity: "error",
      from: { path: "^apps/web/(domain/|.+/domain/)" },
      to: {},
    },
    {
      name: "learn-area-without-session",
      comment: "§8.5 rule 7 and §8.6: (learn) is a static shell; it never imports session modules or next/headers.",
      severity: "error",
      from: { path: "^apps/web/app/\\(learn\\)/" },
      to: { path: SESSION_MODULES },
    },
    {
      name: "sefirot-map-isolated",
      comment: "§8.5 rule 8 and RN-90: the Sefirot map imports neither learning, economy, lib/local nor session modules.",
      severity: "error",
      from: { path: "^apps/web/lib/screens/sefirot-map/" },
      to: { path: ["^packages/(learning|economy)/", "^apps/web/lib/local/", ...SESSION_MODULES] },
    },
    {
      name: "guide-out-of-sensitive",
      comment:
        "§8.5 rule 12 (MJ-5), I43 and RN-122: no Guia on the screens of help, check-in, practice, the Story (story-view.tsx only, not the whole day/ folder), forgiveness, the Sefirot map and the tree origin. Per file and by any path, direct or through another module.",
      severity: "error",
      from: { path: GUIDE_FREE_SCREENS },
      to: { path: "^apps/web/lib/screens/guide/", reachable: true },
    },
    {
      name: "map-without-local-data",
      comment:
        "§8.5 rule 13 and IJ-10: the Mapa screen reads nothing of the device. It gets MapState and TreeState by props, from the same reading that serves /tree; lib/map does the reading.",
      severity: "error",
      from: { path: "^apps/web/lib/screens/map/" },
      to: { path: "^apps/web/lib/local/", reachable: true },
    },
    {
      name: "kept-sayings-only-in-encounter",
      comment:
        "§8.5 rule 18 (Revisão 3.2.1): the sayings kept with \"Levar comigo\" (RF-68, I60) are read and written only by the Encontro and by the \"Frases guardadas\" screen; nothing that projects, syncs or observes reaches them.",
      severity: "error",
      from: { pathNot: "^apps/web/lib/(screens/encounter/|screens/kept-sayings/|local/kept-sayings)" },
      to: { path: "^apps/web/lib/local/kept-sayings" },
    },
    {
      name: "planet-without-local-data",
      comment:
        "§8.5 rules 13 and 19 (Revisão 3.2.1): the planet layer gets regions and figures by props, like the flat Mapa; only its Encontro reaches the kept sayings.",
      severity: "error",
      from: { path: "^apps/web/lib/screens/planet/" },
      to: { path: "^apps/web/lib/local/(?!kept-sayings)" },
    },
    {
      name: "authed-api-only-through-client",
      comment:
        "§8.5 rule 9 and §8.7 item 8: only lib/api/authed.ts talks to the authenticated API; client code never imports app/api. ESLint rejects fetch without credentials: \"omit\" elsewhere.",
      severity: "error",
      from: { path: "^apps/web/", pathNot: "^apps/web/app/api/" },
      to: { path: "^apps/web/app/api/" },
    },
    {
      name: "packages-never-import-apps",
      severity: "error",
      from: { path: "^packages/" },
      to: { path: "^apps/" },
    },
    {
      name: "no-circular",
      severity: "error",
      from: {},
      to: { circular: true },
    },
    {
      name: "not-resolvable",
      severity: "error",
      from: {},
      to: { couldNotResolve: true },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    exclude: { path: ["(^|/)(\\.next|\\.turbo|dist|coverage|playwright-report|test-results)/", "next-env\\.d\\.ts$"] },
    tsPreCompilationDeps: true,
    enhancedResolveOptions: {
      exportsFields: ["exports"],
      conditionNames: ["types", "import", "require", "node", "default"],
      extensions: [".ts", ".tsx", ".js", ".mjs", ".cjs", ".json", ".d.ts"],
    },
  },
};

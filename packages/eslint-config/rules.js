import {
  ANIMATION_ENGINE_PACKAGES,
  DOMAIN_PACKAGES,
  EXCLUDED_PACKAGES,
  LLM_SDK_PACKAGES,
  SENTRY_PACKAGES,
  SENTRY_REPLAY_NAMES,
  SENTRY_REPLAY_PACKAGES,
  SESSION_MODULE_PATTERNS,
} from "./restrictions.js";

/*
 * In flat config a rule declared again in a later block replaces the earlier options instead of merging them.
 * Each scope therefore builds its full option list from these helpers.
 */

const packagePatterns = (names, message) =>
  names.map((name) => ({
    group: name.endsWith("/*") ? [name, name.slice(0, -2)] : [name, `${name}/*`],
    message,
  }));

const GLOBAL_PATTERNS = [
  ...packagePatterns(LLM_SDK_PACKAGES, "I15: LLM SDKs are forbidden in Evolum (the product works without AI)."),
  ...packagePatterns(EXCLUDED_PACKAGES, "§8.1: library excluded from the MVP."),
  ...packagePatterns(ANIMATION_ENGINE_PACKAGES, "RNF-18 / §9.1 rule 14: no game engine nor animation library (CSS, Web Animations API, View Transitions only)."),
  ...packagePatterns(SENTRY_REPLAY_PACKAGES, "§8.9: Sentry session replay is forbidden."),
  {
    group: ["@evolum/*/src", "@evolum/*/src/**", "@evolum/*/application", "@evolum/*/application/**", "@evolum/*/infra", "@evolum/*/infra/**"],
    message: "Package boundary: import another package only through its public entry points (\".\", /domain, /ports, /composition).",
  },
];

const GLOBAL_PATHS = SENTRY_PACKAGES.map((name) => ({
  name,
  importNames: SENTRY_REPLAY_NAMES,
  message: "§8.9: Sentry session replay is forbidden.",
}));

/** `no-restricted-imports` with the global bans plus the scope's own patterns. */
export function restrictedImports(extraPatterns = [], allowed = []) {
  const patterns = GLOBAL_PATTERNS.filter((p) => !allowed.includes(p.group[0]));
  return ["error", { paths: GLOBAL_PATHS, patterns: [...patterns, ...extraPatterns] }];
}

export const SESSION_IMPORT_PATTERNS = [
  {
    group: SESSION_MODULE_PATTERNS,
    message: "§8.5 rule 7 / RN-90: this area never reads the session on the server (cookies(), headers(), session modules).",
  },
];

const INFRA_PACKAGES = ["next", "next/*", "drizzle-orm", "drizzle-orm/*", "drizzle-kit", "pg", "@evolum/db"];

/** Domain layer: pure. No framework, no database, no other domain, no outer layer. */
export const DOMAIN_LAYER_PATTERNS = [
  {
    group: [...INFRA_PACKAGES, ...DOMAIN_PACKAGES, ...DOMAIN_PACKAGES.map((name) => `${name}/*`)],
    message: "Boundary 1: src/domain is pure (no next, drizzle-orm, database or other domain package).",
  },
  {
    group: ["**/ports", "**/ports/**", "**/application", "**/application/**", "**/infra", "**/infra/**", "**/composition", "**/composition.ts"],
    message: "Boundary 1: src/domain imports only src/domain.",
  },
];

/** Ports and application: depend only on domain and ports; no Drizzle types, no infra, no composition. */
export const PORTS_AND_APPLICATION_PATTERNS = [
  {
    group: INFRA_PACKAGES,
    message: "Hexagonal layers: ports and application never see Drizzle, pg, next or @evolum/db.",
  },
  {
    group: ["**/infra", "**/infra/**", "**/composition", "**/composition.ts"],
    message: "Hexagonal layers: ports and application never import infra or composition.",
  },
];

/** Between domain packages only /ports and /composition are allowed. */
export const CROSS_DOMAIN_PATTERNS = [
  {
    // A regex, not a group: a gitignore-style group "@evolum/x" would also match "@evolum/x/ports".
    regex: `^(${DOMAIN_PACKAGES.join("|")})(/domain)?$`,
    message: "Domain boundary: another domain is reached only through its /ports or /composition.",
  },
];

const GLOBAL_SYNTAX = [
  {
    selector: `MemberExpression[property.name=/^(${SENTRY_REPLAY_NAMES.join("|")})$/]`,
    message: "§8.9: Sentry session replay is forbidden.",
  },
  {
    selector: "Property[key.name=/^replays(Session|OnError)SampleRate$/]",
    message: "§8.9: Sentry session replay is forbidden.",
  },
];

export const SESSION_SYNTAX = [
  {
    selector: "CallExpression[callee.name=/^(cookies|headers|draftMode)$/]",
    message: "§8.5 rule 7: (learn) pages never call cookies()/headers().",
  },
];

/** §8.5 rule 9: outside lib/api/authed.ts, fetch must say `credentials: "omit"`. */
const FETCH_MESSAGE = '§8.5 rule 9: only lib/api/authed.ts sends cookies. Use { credentials: "omit" } here.';
export const FETCH_WITHOUT_OMIT_SYNTAX = [
  {
    selector: "CallExpression[callee.name='fetch']:not(:has(Property[key.name='credentials'][value.value='omit']))",
    message: FETCH_MESSAGE,
  },
  {
    selector: "CallExpression[callee.property.name='fetch']:not(:has(Property[key.name='credentials'][value.value='omit']))",
    message: FETCH_MESSAGE,
  },
];

export function restrictedSyntax(extra = []) {
  return ["error", ...GLOBAL_SYNTAX, ...extra];
}

export const MATH_RANDOM_RULE = [
  "error",
  {
    object: "Math",
    property: "random",
    message: "I3/I15: domain code is deterministic. Use the seeded PRNG from @evolum/items.",
  },
];

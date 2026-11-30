import { config as baseConfig } from "./base.js";
import {
  CROSS_DOMAIN_PATTERNS,
  DOMAIN_LAYER_PATTERNS,
  MATH_RANDOM_RULE,
  PORTS_AND_APPLICATION_PATTERNS,
  restrictedImports,
} from "./rules.js";

/**
 * Domain packages and @evolum/items: deterministic (no `Math.random`, I3/I15) with hexagonal layers.
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const domainConfig = [
  ...baseConfig,
  {
    files: ["**/*.{ts,tsx,js,mjs,cjs}"],
    rules: {
      "no-restricted-properties": MATH_RANDOM_RULE,
      "no-restricted-imports": restrictedImports(CROSS_DOMAIN_PATTERNS),
    },
  },
  {
    files: ["src/domain/**"],
    rules: {
      "no-restricted-imports": restrictedImports(DOMAIN_LAYER_PATTERNS),
    },
  },
  {
    files: ["src/ports/**", "src/application/**"],
    rules: {
      "no-restricted-imports": restrictedImports([...CROSS_DOMAIN_PATTERNS, ...PORTS_AND_APPLICATION_PATTERNS]),
    },
  },
];

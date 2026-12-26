import { globalIgnores } from "eslint/config";
import pluginNext from "@next/eslint-plugin-next";
import pluginReactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import { config as baseConfig } from "./base.js";
import {
  FETCH_WITHOUT_OMIT_SYNTAX,
  SESSION_IMPORT_PATTERNS,
  SESSION_SYNTAX,
  restrictedImports,
  restrictedSyntax,
} from "./rules.js";
import { STREET_3D_FILE, STREET_3D_PACKAGE } from "./restrictions.js";

/** §8.5 rule 9: the only module that sends the session cookie. */
const AUTHED_CLIENT = "lib/api/authed.ts";

/** §8.5 rule 7: the learner's static area. Parentheses are escaped for minimatch. */
const LEARN_FILES = ["app/\\(learn\\)/**"];

/** §8.5 rule 8 / RN-90: the Sefirot map is isolated from progress, personal space and session. */
const SEFIROT_MAP_FILES = ["lib/screens/sefirot-map/**"];
const SEFIROT_MAP_IMPORTS = [
  ...SESSION_IMPORT_PATTERNS,
  {
    group: [
      "@evolum/learning",
      "@evolum/learning/*",
      "@evolum/economy",
      "@evolum/economy/*",
      "**/local",
      "**/local/**",
      "@/lib/local",
      "@/lib/local/**",
    ],
    message: "§8.5 rule 8 / RN-90: the Sefirot map never imports progress, personal space or session.",
  },
];

/**
 * apps/web (Next.js App Router).
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const nextJsConfig = [
  ...baseConfig,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "playwright-report/**", "test-results/**"]),
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.serviceworker,
      },
    },
  },
  {
    plugins: {
      "@next/next": pluginNext,
    },
    rules: {
      ...pluginNext.configs.recommended.rules,
      ...pluginNext.configs["core-web-vitals"].rules,
    },
  },
  pluginReactHooks.configs.flat.recommended,
  {
    files: ["**/*.{ts,tsx,js,mjs}"],
    ignores: [AUTHED_CLIENT],
    rules: {
      "no-restricted-syntax": restrictedSyntax(FETCH_WITHOUT_OMIT_SYNTAX),
    },
  },
  {
    files: LEARN_FILES,
    rules: {
      "no-restricted-imports": restrictedImports(SESSION_IMPORT_PATTERNS),
      "no-restricted-syntax": restrictedSyntax([...FETCH_WITHOUT_OMIT_SYNTAX, ...SESSION_SYNTAX]),
    },
  },
  {
    files: SEFIROT_MAP_FILES,
    rules: {
      "no-restricted-imports": restrictedImports(SEFIROT_MAP_IMPORTS),
      "no-restricted-syntax": restrictedSyntax([...FETCH_WITHOUT_OMIT_SYNTAX, ...SESSION_SYNTAX]),
    },
  },
  {
    // Exceção aprovada pelo fundador em 24/12/2026 (rua 3D): the only file that may import `three`.
    files: [STREET_3D_FILE.replace(/^apps\/web\//, "")],
    rules: {
      "no-restricted-imports": restrictedImports([], [STREET_3D_PACKAGE]),
    },
  },
];

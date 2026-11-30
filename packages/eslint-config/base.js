import babelParser from "@babel/eslint-parser";
import js from "@eslint/js";
import turboPlugin from "eslint-plugin-turbo";
import { restrictedImports, restrictedSyntax } from "./rules.js";

/**
 * Evolum base config (flat config).
 * Parser: Babel, as in the official Turborepo starter (TypeScript 7 does not expose the JS API that
 * typescript-eslint needs). The TypeScript syntax plugin is enabled directly in parserOpts: with Babel 8,
 * @babel/preset-typescript passed through babelOptions does not reach the parser.
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const config = [
  js.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,tsx,jsx}"],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          babelrc: false,
          configFile: false,
          parserOpts: { plugins: ["typescript"] },
        },
      },
    },
    plugins: {
      turbo: turboPlugin,
    },
    rules: {
      "turbo/no-undeclared-env-vars": "error",
      "no-restricted-imports": restrictedImports(),
      "no-restricted-syntax": restrictedSyntax(),
      // Babel does not resolve types; `tsc` checks names.
      "no-undef": "off",
      "no-unused-vars": "off",
    },
  },
  {
    // JSX only where the extension says so: in .ts files `<T>value` is a type assertion.
    files: ["**/*.{tsx,jsx}"],
    languageOptions: {
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          babelrc: false,
          configFile: false,
          parserOpts: { plugins: ["typescript", "jsx"] },
        },
      },
    },
  },
  {
    ignores: ["dist/**", "coverage/**", ".turbo/**"],
  },
];

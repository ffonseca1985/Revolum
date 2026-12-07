import { defineConfig } from "vitest/config";

// Unit tests of apps/web. End-to-end tests live in e2e/ and run with Playwright.
// JSX uses the automatic runtime so component tests can render to static markup.
export default defineConfig({
  oxc: { jsx: { runtime: "automatic" } },
  test: { include: ["lib/**/*.test.{ts,tsx}", "scripts/**/*.test.ts"] },
});

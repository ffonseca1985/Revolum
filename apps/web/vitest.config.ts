import { defineConfig } from "vitest/config";

// Unit tests of apps/web. End-to-end tests live in e2e/ and run with Playwright.
export default defineConfig({
  test: { include: ["lib/**/*.test.{ts,tsx}", "scripts/**/*.test.ts"] },
});

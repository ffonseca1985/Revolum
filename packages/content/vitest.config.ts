import { defineConfig } from "vitest/config";

// The build and fixture tests compile every pack of content/**; the time grows with the content (six new Trilhas on
// 19/12/2026 pushed two of them past the 5 s default). 30 s keeps a real hang visible.
export default defineConfig({
  test: { testTimeout: 30_000 },
});

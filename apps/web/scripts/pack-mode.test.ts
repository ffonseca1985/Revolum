import { describe, expect, it } from "vitest";
import { includeDraft } from "./pack-mode.ts";

describe("pack build mode (RF-37)", () => {
  it("production never includes drafts, whatever the flags", () => {
    expect(includeDraft({ argv: ["--preview"], env: { VERCEL_ENV: "production", EVOLUM_INCLUDE_DRAFT: "1" } })).toBe(false);
    expect(includeDraft({ argv: [], env: {} })).toBe(false);
  });
  it("dev, Vercel preview and the E2E flag include drafts", () => {
    expect(includeDraft({ argv: ["--preview"], env: {} })).toBe(true);
    expect(includeDraft({ argv: [], env: { VERCEL_ENV: "preview" } })).toBe(true);
    expect(includeDraft({ argv: [], env: { EVOLUM_INCLUDE_DRAFT: "1" } })).toBe(true);
  });
});

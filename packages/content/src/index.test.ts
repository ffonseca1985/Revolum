import { describe, expect, it } from "vitest";
import type { Database } from "@evolum/db";
import { createContentRepositories } from "./composition.ts";
import { BOUNDED_CONTEXT } from "./index.ts";
import { contentSchema } from "./infra/schema.ts";

describe("@evolum/content", () => {
  it("owns the PostgreSQL schema \"content\"", () => {
    expect(BOUNDED_CONTEXT).toBe("content");
    expect(contentSchema.schemaName).toBe("content");
  });

  it("builds its repositories on a handle it receives", () => {
    expect(createContentRepositories({} as Database)).toEqual({});
  });
});

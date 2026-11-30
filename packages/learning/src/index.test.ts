import { describe, expect, it } from "vitest";
import type { Database } from "@evolum/db";
import { createLearningRepositories } from "./composition.ts";
import { BOUNDED_CONTEXT } from "./index.ts";
import { learningSchema } from "./infra/schema.ts";

describe("@evolum/learning", () => {
  it("owns the PostgreSQL schema \"learning\"", () => {
    expect(BOUNDED_CONTEXT).toBe("learning");
    expect(learningSchema.schemaName).toBe("learning");
  });

  it("builds its repositories on a handle it receives", () => {
    expect(createLearningRepositories({} as Database)).toEqual({});
  });
});

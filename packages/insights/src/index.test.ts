import { describe, expect, it } from "vitest";
import type { Database } from "@evolum/db";
import { createInsightsRepositories } from "./composition.ts";
import { BOUNDED_CONTEXT } from "./index.ts";
import { insightsSchema } from "./infra/schema.ts";

describe("@evolum/insights", () => {
  it("owns the PostgreSQL schema \"insights\"", () => {
    expect(BOUNDED_CONTEXT).toBe("insights");
    expect(insightsSchema.schemaName).toBe("insights");
  });

  it("builds its repositories on a handle it receives", () => {
    expect(createInsightsRepositories({} as Database)).toEqual({});
  });
});

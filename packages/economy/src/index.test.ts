import { describe, expect, it } from "vitest";
import type { Database } from "@evolum/db";
import { createEconomyRepositories } from "./composition.ts";
import { BOUNDED_CONTEXT } from "./index.ts";
import { economySchema } from "./infra/schema.ts";

describe("@evolum/economy", () => {
  it("owns the PostgreSQL schema \"economy\"", () => {
    expect(BOUNDED_CONTEXT).toBe("economy");
    expect(economySchema.schemaName).toBe("economy");
  });

  it("builds its repositories on a handle it receives", () => {
    expect(createEconomyRepositories({} as Database)).toEqual({});
  });
});

import { describe, expect, it } from "vitest";
import type { Database } from "@evolum/db";
import { createIdentityRepositories } from "./composition.ts";
import { BOUNDED_CONTEXT } from "./index.ts";
import { identitySchema } from "./infra/schema.ts";

describe("@evolum/identity", () => {
  it("owns the PostgreSQL schema \"identity\"", () => {
    expect(BOUNDED_CONTEXT).toBe("identity");
    expect(identitySchema.schemaName).toBe("identity");
  });

  it("builds its repositories on a handle it receives", () => {
    expect(createIdentityRepositories({} as Database)).toEqual({});
  });
});

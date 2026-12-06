import { uuidv7 } from "@evolum/db";
import { openTestDatabase, rolledBack, SQLSTATE, sqlState } from "@evolum/db/testing";
import { sql } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";

// E2 tests against a real PostgreSQL (§7.1 consent, RN-74, RN-76). Every test runs in a rolled-back transaction.
const { db, close } = openTestDatabase();
afterAll(close);

describe("identity.consent is append-only for evolum_app", () => {
  for (const [name, statement] of [
    ["UPDATE", (id: string) => sql`UPDATE identity.consent SET granted_at = now() - interval '1 day' WHERE id = ${id}`],
    ["DELETE", (id: string) => sql`DELETE FROM identity.consent WHERE id = ${id}`],
  ] as const) {
    it(`rejects ${name}`, async () => {
      const state = await sqlState(
        rolledBack(db, async (tx) => {
          const userId = uuidv7();
          const consentId = uuidv7();
          await tx.execute(sql`INSERT INTO identity."user" (id, name) VALUES (${userId}, 'Pessoa de teste')`);
          await tx.execute(sql`SET LOCAL ROLE evolum_app`);
          await tx.execute(sql`
            INSERT INTO identity.consent (id, user_id, purpose, text_version) VALUES (${consentId}, ${userId}, 'termos_uso', '2026-11-29')`);
          await tx.execute(statement(consentId));
        }),
      );
      expect(state).toBe(SQLSTATE.insufficientPrivilege);
    });
  }
});

describe("identity.profile", () => {
  it("requires the 18+ declaration and starts with local_started_at empty (I17, RN-76)", async () => {
    const result = await rolledBack(db, async (tx) => {
      const userId = uuidv7();
      await tx.execute(sql`INSERT INTO identity."user" (id, name) VALUES (${userId}, 'Pessoa de teste')`);
      const missing = await sqlState(tx.transaction((sp) => sp.execute(sql`INSERT INTO identity.profile (user_id) VALUES (${userId})`)));
      const { rows } = await tx.execute<{ local_started_at: string | null; timezone: string }>(sql`
        INSERT INTO identity.profile (user_id, adult_declared_at) VALUES (${userId}, now()) RETURNING local_started_at, timezone`);
      return { missing, row: rows[0] };
    });
    expect(result).toEqual({ missing: "23502", row: { local_started_at: null, timezone: "America/Sao_Paulo" } });
  });
});

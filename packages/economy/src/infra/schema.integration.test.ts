import { uuidv7, type Database } from "@evolum/db";
import { openTestDatabase, rolledBack, SQLSTATE, sqlState } from "@evolum/db/testing";
import { sql } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";

// E2 tests against a real PostgreSQL (I16, RN-04, RN-05, RN-08, RN-09). Every test runs in a rolled-back transaction.
const { db, close } = openTestDatabase();
afterAll(close);

async function createUser(tx: Database): Promise<string> {
  const id = uuidv7();
  await tx.execute(sql`INSERT INTO identity."user" (id, name) VALUES (${id}, 'Pessoa de teste')`);
  return id;
}

/** A user with one reward grant and its ledger entry, written by the owner. */
async function createRewardedUser(tx: Database): Promise<{ userId: string; entryId: string }> {
  const userId = await createUser(tx);
  const grantId = uuidv7();
  const entryId = uuidv7();
  await tx.execute(sql`
    INSERT INTO economy.reward_grant (id, user_id, rule_code, rule_version, subject_id, period_key, source_event_id)
    VALUES (${grantId}, ${userId}, 'lesson_completed', 1, 'renovar-a-mente:1', 'once', ${uuidv7()})`);
  await tx.execute(sql`
    INSERT INTO economy.ledger_entry (id, user_id, amount, kind, reward_grant_id) VALUES (${entryId}, ${userId}, 10, 'reward', ${grantId})`);
  return { userId, entryId };
}

describe("economy.ledger_entry is append-only for evolum_app (I16)", () => {
  it("rejects UPDATE", async () => {
    const state = await sqlState(
      rolledBack(db, async (tx) => {
        const { entryId } = await createRewardedUser(tx);
        await tx.execute(sql`SET LOCAL ROLE evolum_app`);
        await tx.execute(sql`UPDATE economy.ledger_entry SET amount = 20 WHERE id = ${entryId}`);
      }),
    );
    expect(state).toBe(SQLSTATE.insufficientPrivilege);
  });

  it("rejects DELETE", async () => {
    const state = await sqlState(
      rolledBack(db, async (tx) => {
        const { entryId } = await createRewardedUser(tx);
        await tx.execute(sql`SET LOCAL ROLE evolum_app`);
        await tx.execute(sql`DELETE FROM economy.ledger_entry WHERE id = ${entryId}`);
      }),
    );
    expect(state).toBe(SQLSTATE.insufficientPrivilege);
  });

  it("accepts INSERT and SELECT, so a mistake is fixed by a reversal entry (RN-09)", async () => {
    const amounts = await rolledBack(db, async (tx) => {
      const { userId, entryId } = await createRewardedUser(tx);
      await tx.execute(sql`SET LOCAL ROLE evolum_app`);
      await tx.execute(sql`
        INSERT INTO economy.ledger_entry (id, user_id, amount, kind, reverses_entry_id) VALUES (${uuidv7()}, ${userId}, -10, 'reversal', ${entryId})`);
      const { rows } = await tx.execute<{ amount: number }>(sql`SELECT amount FROM economy.ledger_entry WHERE user_id = ${userId} ORDER BY amount`);
      return rows.map((row) => row.amount);
    });
    expect(amounts).toEqual([-10, 10]);
  });

  it("cannot delete a user, which would cascade into the ledger", async () => {
    const state = await sqlState(
      rolledBack(db, async (tx) => {
        const { userId } = await createRewardedUser(tx);
        await tx.execute(sql`SET LOCAL ROLE evolum_app`);
        await tx.execute(sql`DELETE FROM identity."user" WHERE id = ${userId}`);
      }),
    );
    expect(state).toBe(SQLSTATE.insufficientPrivilege);
  });

  it("evolum_privacy deletes the user and the whole ledger with it (RN-74)", async () => {
    const remaining = await rolledBack(db, async (tx) => {
      const { userId } = await createRewardedUser(tx);
      await tx.execute(sql`SET LOCAL ROLE evolum_privacy`);
      await tx.execute(sql`DELETE FROM identity."user" WHERE id = ${userId}`);
      const { rows } = await tx.execute<{ n: number }>(sql`
        SELECT (SELECT count(*) FROM economy.ledger_entry WHERE user_id = ${userId})
             + (SELECT count(*) FROM economy.reward_grant WHERE user_id = ${userId}) AS n`);
      return Number(rows[0]!.n);
    });
    expect(remaining).toBe(0);
  });
});

describe("economy constraints", () => {
  it("rejects a negative xp_balance", async () => {
    const state = await sqlState(
      rolledBack(db, async (tx) => {
        const userId = await createUser(tx);
        await tx.execute(sql`INSERT INTO economy.xp_balance (user_id, amount) VALUES (${userId}, -1)`);
      }),
    );
    expect(state).toBe(SQLSTATE.checkViolation);
  });

  it("rejects a duplicate reward_grant for the same user, rule, subject and period (RN-08)", async () => {
    const state = await sqlState(
      rolledBack(db, async (tx) => {
        const userId = await createUser(tx);
        for (let i = 0; i < 2; i++) {
          await tx.execute(sql`
            INSERT INTO economy.reward_grant (user_id, id, rule_code, rule_version, subject_id, period_key, source_event_id)
            VALUES (${userId}, ${uuidv7()}, 'review_done', 1, 'troco_completar', '2026-12-01', ${uuidv7()})`);
        }
      }),
    );
    expect(state).toBe(SQLSTATE.uniqueViolation);
  });

  it("rejects a second reward_grant for the same source event (RN-08)", async () => {
    const state = await sqlState(
      rolledBack(db, async (tx) => {
        const userId = await createUser(tx);
        const sourceEventId = uuidv7();
        for (const subject of ["renovar-a-mente:1", "renovar-a-mente:2"]) {
          await tx.execute(sql`
            INSERT INTO economy.reward_grant (id, user_id, rule_code, rule_version, subject_id, period_key, source_event_id)
            VALUES (${uuidv7()}, ${userId}, 'lesson_completed', 1, ${subject}, 'once', ${sourceEventId})`);
        }
      }),
    );
    expect(state).toBe(SQLSTATE.uniqueViolation);
  });

  it("rejects a reward_rule whose allowed_regimes contains estudo_fe (RN-05, I7)", async () => {
    const state = await sqlState(
      rolledBack(db, (tx) =>
        tx.execute(sql`
          INSERT INTO economy.reward_rule (code, version, xp, period, allowed_regimes, allowed_activity_kinds)
          VALUES ('lesson_completed', 99, 10, 'once', ARRAY['techne', 'estudo_fe'], ARRAY['knowledge'])`),
      ),
    );
    expect(state).toBe(SQLSTATE.checkViolation);
  });

  it("rejects a reward_rule that accepts discernment (RN-05)", async () => {
    const state = await sqlState(
      rolledBack(db, (tx) =>
        tx.execute(sql`
          INSERT INTO economy.reward_rule (code, version, xp, period, allowed_regimes, allowed_activity_kinds)
          VALUES ('lesson_completed', 99, 10, 'once', ARRAY['techne'], ARRAY['knowledge', 'discernment'])`),
      ),
    );
    expect(state).toBe(SQLSTATE.checkViolation);
  });

  it("ships the two initial rules at 10 XP, techne and ethos only (RN-02, RN-03)", async () => {
    const { rows } = await db.execute<{ code: string; xp: number; period: string; allowed_regimes: string[] }>(
      sql`SELECT code, xp, period, allowed_regimes FROM economy.reward_rule WHERE version = 1 ORDER BY code`,
    );
    expect(rows).toEqual([
      { code: "lesson_completed", xp: 10, period: "once", allowed_regimes: ["techne", "ethos"] },
      { code: "review_done", xp: 10, period: "daily", allowed_regimes: ["techne", "ethos"] },
    ]);
  });

  it("rejects daily_xp above 50 (RN-04), so the conditional UPDATE of the cap returns no row", async () => {
    const result = await rolledBack(db, async (tx) => {
      const userId = await createUser(tx);
      await tx.execute(sql`INSERT INTO economy.daily_xp (user_id, day, amount) VALUES (${userId}, '2026-12-01', 40)`);
      const capped = await tx.execute(sql`
        UPDATE economy.daily_xp SET amount = amount + 20 WHERE user_id = ${userId} AND day = '2026-12-01' AND amount + 20 <= 50 RETURNING amount`);
      const direct = await sqlState(
        tx.transaction((sp) => sp.execute(sql`UPDATE economy.daily_xp SET amount = 51 WHERE user_id = ${userId} AND day = '2026-12-01'`)),
      );
      return { cappedRows: capped.rows.length, direct };
    });
    expect(result).toEqual({ cappedRows: 0, direct: SQLSTATE.checkViolation });
  });
});

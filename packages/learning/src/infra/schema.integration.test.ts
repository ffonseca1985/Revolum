import { uuidv7, type Database } from "@evolum/db";
import { openTestDatabase, rolledBack, SQLSTATE, sqlState } from "@evolum/db/testing";
import { eq, sql } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { answer, attempt } from "./schema.ts";

// E2 tests against a real PostgreSQL (RN-24, RN-78). Every test runs in a rolled-back transaction.
const { db, close } = openTestDatabase();
afterAll(close);

async function createUser(tx: Database, name = "Pessoa de teste"): Promise<string> {
  const id = uuidv7();
  await tx.execute(sql`INSERT INTO identity."user" (id, name) VALUES (${id}, ${name})`);
  return id;
}

async function createCompetency(tx: Database): Promise<string> {
  const id = uuidv7();
  await tx.execute(sql`INSERT INTO content.competency (id, code, axis, label_pt, reviewable) VALUES (${id}, ${`teste.${id}`}, 'M', 'Competência de teste', true)`);
  return id;
}

describe("learning.answer.seed (RN-24)", () => {
  it("stores 4294967295 and reads back the same number", async () => {
    const seed = await rolledBack(db, async (tx) => {
      const userId = await createUser(tx);
      const competencyId = await createCompetency(tx);
      const attemptId = uuidv7();
      const at = new Date("2026-12-01T12:00:00Z");
      await tx.insert(attempt).values({ id: attemptId, userId, kind: "review", startedAt: at, completedAt: at, origin: "online" });
      await tx.insert(answer).values({
        attemptId,
        slot: 99,
        purpose: "review",
        competencyId,
        itemRef: "troco_completar@1",
        seed: 4294967295,
        responseRaw: "R$ 2,50",
        isCorrect: true,
      });
      const [row] = await tx.select({ seed: answer.seed }).from(answer).where(eq(answer.attemptId, attemptId));
      return row?.seed;
    });
    expect(seed).toBe(4294967295);
  });

  it("rejects a seed outside 0..4294967295", async () => {
    const state = await sqlState(
      rolledBack(db, async (tx) => {
        const userId = await createUser(tx);
        const competencyId = await createCompetency(tx);
        const attemptId = uuidv7();
        await tx.execute(sql`
          INSERT INTO learning.attempt (id, user_id, kind, started_at, completed_at, origin) VALUES (${attemptId}, ${userId}, 'review', now(), now(), 'online')`);
        await tx.execute(sql`
          INSERT INTO learning.answer (attempt_id, slot, purpose, competency_id, item_ref, seed, response_raw, is_correct)
          VALUES (${attemptId}, 99, 'review', ${competencyId}, 'troco_completar@1', 4294967296, '1', false)`);
      }),
    );
    expect(state).toBe(SQLSTATE.checkViolation);
  });
});

describe("deleting a Facilitator's user (RN-78)", () => {
  it("deletes the cohort, its members, its circle attendance and its weekly snapshots", async () => {
    const counts = await rolledBack(db, async (tx) => {
      const facilitator = await createUser(tx, "Facilitadora de teste");
      const member = await createUser(tx, "Membro de teste");
      const cohortId = uuidv7();
      await tx.execute(sql`
        INSERT INTO learning.cohort (id, code, name, city, facilitator_user_id) VALUES (${cohortId}, 'ZZZZZ9', 'Turma de teste', 'Cidade', ${facilitator})`);
      await tx.execute(sql`INSERT INTO learning.cohort_member (cohort_id, user_id) VALUES (${cohortId}, ${member})`);
      await tx.execute(sql`INSERT INTO learning.circle_attendance (id, cohort_id, met_on, present_count) VALUES (${uuidv7()}, ${cohortId}, '2026-12-01', 7)`);
      await tx.execute(sql`INSERT INTO insights.cohort_weekly_snapshot (cohort_id, week_start, payload) VALUES (${cohortId}, '2026-11-30', '{}')`);

      await tx.execute(sql`SET LOCAL ROLE evolum_privacy`);
      await tx.execute(sql`DELETE FROM identity."user" WHERE id = ${facilitator}`);

      const { rows } = await tx.execute<Record<string, string>>(sql`
        SELECT (SELECT count(*) FROM learning.cohort WHERE id = ${cohortId}) AS cohort,
               (SELECT count(*) FROM learning.cohort_member WHERE cohort_id = ${cohortId}) AS member,
               (SELECT count(*) FROM learning.circle_attendance WHERE cohort_id = ${cohortId}) AS attendance,
               (SELECT count(*) FROM insights.cohort_weekly_snapshot WHERE cohort_id = ${cohortId}) AS snapshot,
               (SELECT count(*) FROM identity."user" WHERE id = ${member}) AS member_user`);
      return Object.fromEntries(Object.entries(rows[0]!).map(([key, value]) => [key, Number(value)]));
    });
    expect(counts).toEqual({ cohort: 0, member: 0, attendance: 0, snapshot: 0, member_user: 1 });
  });

  it("rejects a cohort code outside the alphabet without 0, O, 1, I and L (RF-31)", async () => {
    const state = await sqlState(
      rolledBack(db, async (tx) => {
        const facilitator = await createUser(tx);
        await tx.execute(sql`INSERT INTO learning.cohort (id, code, name, facilitator_user_id) VALUES (${uuidv7()}, 'ABC1OL', 'Turma', ${facilitator})`);
      }),
    );
    expect(state).toBe(SQLSTATE.checkViolation);
  });
});

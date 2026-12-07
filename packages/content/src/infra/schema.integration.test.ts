import { uuidv7, type Database } from "@evolum/db";
import { openTestDatabase, rolledBack, SQLSTATE, sqlState } from "@evolum/db/testing";
import { sql } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";

// E2 tests against a real PostgreSQL (RN-27, RN-39, RN-54). Every test runs in a rolled-back transaction.
// Inserts run as evolum_app, the role that imports content.
const { db, close } = openTestDatabase();
afterAll(close);

async function createLesson(tx: Database): Promise<{ pathId: string; lessonVersionId: string }> {
  const pathId = uuidv7();
  const lessonVersionId = uuidv7();
  await tx.execute(sql`INSERT INTO content.path (id, code, title) VALUES (${pathId}, ${`trilha-${pathId}`}, 'Trilha de teste')`);
  await tx.execute(sql`
    INSERT INTO content.lesson_version (id, path_id, day_number, kind, content_hash, regime, knowledge_item_count, pack_url)
    VALUES (${lessonVersionId}, ${pathId}, 1, 'lesson', ${`hash-${lessonVersionId}`}, 'techne', 3, '/packs/x.json')`);
  return { pathId, lessonVersionId };
}

describe("content.lesson_version (RN-27)", () => {
  it("rejects a rest Day with a regime", async () => {
    const state = await sqlState(
      rolledBack(db, async (tx) => {
        const { pathId } = await createLesson(tx);
        await tx.execute(sql`SET LOCAL ROLE evolum_app`);
        await tx.execute(sql`
          INSERT INTO content.lesson_version (path_id, id, day_number, kind, content_hash, regime, knowledge_item_count, pack_url)
          VALUES (${pathId}, ${uuidv7()}, 5, 'rest', 'hash-rest', 'ethos', 0, '/packs/rest.json')`);
      }),
    );
    expect(state).toBe(SQLSTATE.checkViolation);
  });

  it("rejects a lesson with fewer than 3 knowledge Items or a faith regime", async () => {
    for (const [regime, count] of [
      ["techne", 2],
      ["estudo_fe", 3],
    ] as const) {
      const state = await sqlState(
        rolledBack(db, async (tx) => {
          const { pathId } = await createLesson(tx);
          await tx.execute(sql`
            INSERT INTO content.lesson_version (path_id, id, day_number, kind, content_hash, regime, knowledge_item_count, pack_url)
            VALUES (${pathId}, ${uuidv7()}, 2, 'lesson', 'hash-2', ${regime}, ${count}, '/packs/2.json')`);
        }),
      );
      expect(state, `${regime} with ${count}`).toBe(SQLSTATE.checkViolation);
    }
  });

  it("accepts a rest Day without regime and Items", async () => {
    const kind = await rolledBack(db, async (tx) => {
      const { pathId } = await createLesson(tx);
      await tx.execute(sql`SET LOCAL ROLE evolum_app`);
      const { rows } = await tx.execute<{ kind: string }>(sql`
        INSERT INTO content.lesson_version (path_id, id, day_number, kind, content_hash, knowledge_item_count, pack_url)
        VALUES (${pathId}, ${uuidv7()}, 5, 'rest', 'hash-rest', 0, '/packs/rest.json') RETURNING kind`);
      return rows[0]!.kind;
    });
    expect(kind).toBe("rest");
  });
});

describe("content.mission_version (RN-39)", () => {
  it("imports a second version of the same Mission without error", async () => {
    const versions = await rolledBack(db, async (tx) => {
      const { pathId, lessonVersionId } = await createLesson(tx);
      await tx.execute(sql`SET LOCAL ROLE evolum_app`);
      const missionId = uuidv7();
      await tx.execute(sql`INSERT INTO content.mission (id, code, path_id, day_number) VALUES (${missionId}, ${`d01.teste-${missionId}`}, ${pathId}, 1)`);
      const corrected = uuidv7();
      await tx.execute(sql`
        INSERT INTO content.lesson_version (id, path_id, day_number, kind, content_hash, regime, knowledge_item_count, pack_url)
        VALUES (${corrected}, ${pathId}, 1, 'lesson', 'hash-corrigido', 'techne', 3, '/packs/y.json')`);
      for (const lesson of [lessonVersionId, corrected]) {
        await tx.execute(sql`INSERT INTO content.mission_version (id, mission_id, lesson_version_id) VALUES (${uuidv7()}, ${missionId}, ${lesson})`);
      }
      const { rows } = await tx.execute<{ n: string }>(sql`SELECT count(*) AS n FROM content.mission_version WHERE mission_id = ${missionId}`);
      return Number(rows[0]!.n);
    });
    expect(versions).toBe(2);
  });
});

describe("content.review (RN-54)", () => {
  it("stores a review with domain 'jewish'", async () => {
    const domain = await rolledBack(db, async (tx) => {
      const { lessonVersionId } = await createLesson(tx);
      await tx.execute(sql`SET LOCAL ROLE evolum_app`);
      const { rows } = await tx.execute<{ domain: string }>(sql`
        INSERT INTO content.review (id, lesson_version_id, domain, reviewer_name, reviewed_at, block_hash, approval_ref)
        VALUES (${uuidv7()}, ${lessonVersionId}, 'jewish', 'Revisor de teste', now(), 'hash-bloco', 'PR #1') RETURNING domain`);
      return rows[0]!.domain;
    });
    expect(domain).toBe("jewish");
  });

  // J7, migration 0003_review_domain_history (§7.1): the historian of the Guias and the teacher of the early years.
  async function insertReview(tx: Database, domain: string): Promise<string> {
    const { lessonVersionId } = await createLesson(tx);
    await tx.execute(sql`SET LOCAL ROLE evolum_app`);
    const { rows } = await tx.execute<{ domain: string }>(sql`
      INSERT INTO content.review (id, lesson_version_id, domain, reviewer_name, reviewed_at, block_hash, approval_ref)
      VALUES (${uuidv7()}, ${lessonVersionId}, ${domain}, 'Revisor de teste', now(), 'hash-bloco', 'PR #1') RETURNING domain`);
    return rows[0]!.domain;
  }

  it("stores a review with domain 'history' and with domain 'early_education'", async () => {
    expect(await rolledBack(db, (tx) => insertReview(tx, "history"))).toBe("history");
    expect(await rolledBack(db, (tx) => insertReview(tx, "early_education"))).toBe("early_education");
  });

  it("rejects a domain outside the list", async () => {
    expect(await sqlState(rolledBack(db, (tx) => insertReview(tx, "historia")))).toBe(SQLSTATE.checkViolation);
  });
});

describe("content.item_template level (RN-136)", () => {
  async function insertTemplate(tx: Database, level: string): Promise<string> {
    const competencyId = uuidv7();
    await tx.execute(sql`INSERT INTO content.competency (id, code, axis, label_pt) VALUES (${competencyId}, ${`comp-${competencyId}`}, 'M', 'Competência de teste')`);
    await tx.execute(sql`SET LOCAL ROLE evolum_app`);
    const { rows } = await tx.execute<{ level: string }>(sql`
      INSERT INTO content.item_template (id, code, version, competency_id, level, generator_key, code_hash)
      VALUES (${uuidv7()}, ${`tpl_${competencyId}`}, 1, ${competencyId}, ${level}, 'teste@1', 'hash-teste') RETURNING level`);
    return rows[0]!.level;
  }

  it("stores level 'Nm' (N−)", async () => {
    expect(await rolledBack(db, (tx) => insertTemplate(tx, "Nm"))).toBe("Nm");
  });

  it("rejects a level outside Nm and N0 to N6", async () => {
    expect(await sqlState(rolledBack(db, (tx) => insertTemplate(tx, "N7")))).toBe(SQLSTATE.checkViolation);
  });
});

describe("content is immutable after import for evolum_app", () => {
  it("rejects UPDATE and DELETE", async () => {
    for (const statement of [sql`UPDATE content.lesson_version SET pack_url = '/outro.json'`, sql`DELETE FROM content.lesson_version`]) {
      const state = await sqlState(
        rolledBack(db, async (tx) => {
          await createLesson(tx);
          await tx.execute(sql`SET LOCAL ROLE evolum_app`);
          await tx.execute(statement);
        }),
      );
      expect(state).toBe(SQLSTATE.insufficientPrivilege);
    }
  });
});

import { createDatabase, type Database } from "./database.ts";

/**
 * Helpers for integration tests against a real PostgreSQL (`pnpm db:test`). Test code only.
 * The default URL is the local Docker database of docker-compose.yml, never a real one.
 */
export function openTestDatabase(): { db: Database; close: () => Promise<void> } {
  return createDatabase(process.env.DATABASE_URL ?? "postgres://evolum:evolum@localhost:5432/evolum");
}

class Rollback extends Error {}

/** Runs `run` in a transaction that is always rolled back, so tests leave no rows and can run in parallel. */
export async function rolledBack<T>(db: Database, run: (tx: Database) => Promise<T>): Promise<T> {
  let result: { value: T } | undefined;
  try {
    await db.transaction(async (tx) => {
      result = { value: await run(tx) };
      throw new Rollback();
    });
  } catch (error) {
    if (!(error instanceof Rollback)) throw error;
  }
  return result!.value;
}

/** The SQLSTATE a promise rejects with (Drizzle wraps the driver error in `cause`), or null if it resolves. */
export async function sqlState(promise: Promise<unknown>): Promise<string | null> {
  try {
    await promise;
    return null;
  } catch (error) {
    for (let e: unknown = error; e instanceof Error; e = e.cause) {
      if ("code" in e && typeof e.code === "string") return e.code;
    }
    throw error;
  }
}

/** SQLSTATE codes the tests expect. */
export const SQLSTATE = {
  checkViolation: "23514",
  uniqueViolation: "23505",
  insufficientPrivilege: "42501",
} as const;

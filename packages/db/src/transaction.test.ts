import { describe, expect, it } from "vitest";
import type { Database } from "./database.ts";
import { createTransactionRunner } from "./transaction.ts";

describe("createTransactionRunner", () => {
  it("rebuilds the repositories on the transaction handle and pins READ COMMITTED", async () => {
    const tx = { name: "tx" };
    const calls: unknown[] = [];
    const db = {
      transaction: (fn: (handle: unknown) => Promise<unknown>, config: unknown) => {
        calls.push(config);
        return fn(tx);
      },
    } as unknown as Database;

    const run = createTransactionRunner(db, (handle) => ({ learning: { handle }, economy: { handle } }));
    const result = await run(async (repos) => [repos.learning.handle, repos.economy.handle]);

    expect(result).toEqual([tx, tx]);
    expect(calls).toEqual([{ isolationLevel: "read committed" }]);
  });
});

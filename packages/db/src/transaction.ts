import type { Database } from "./database.ts";

export type TransactionRunner<TRepos> = <T>(run: (repos: TRepos) => Promise<T>) => Promise<T>;

/**
 * Atomic write across domains: opens one transaction and rebuilds every domain's repositories on its handle,
 * so they all share the same connection. Isolation is pinned to READ COMMITTED.
 * Build it on the pooled handle; on a transaction handle `transaction` only opens a savepoint.
 */
export function createTransactionRunner<TRepos>(db: Database, buildRepos: (tx: Database) => TRepos): TransactionRunner<TRepos> {
  return (run) => db.transaction((tx) => run(buildRepos(tx)), { isolationLevel: "read committed" });
}

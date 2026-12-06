import type { NodePgQueryResultHKT } from "drizzle-orm/node-postgres";
import { drizzle } from "drizzle-orm/node-postgres";
import type { PgDatabase } from "drizzle-orm/pg-core";
import pg from "pg";

/**
 * The database handle every repository receives. Both the pooled handle and a transaction handle satisfy it,
 * so a repository built on either runs the same code. Repositories never read env or open connections.
 */
export type Database = PgDatabase<NodePgQueryResultHKT>;

/**
 * Opens the shared pool. Called once by the app's composition root, never by a domain package.
 * node-postgres everywhere, including production through the Neon pooler: docs/adr/driver-e-transacoes.md.
 */
export function createDatabase(connectionString: string): { db: Database; close: () => Promise<void> } {
  const pool = new pg.Pool({ connectionString });
  return { db: drizzle(pool), close: () => pool.end() };
}

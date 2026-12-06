import { readFile } from "node:fs/promises";
import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { createDatabase } from "./database.ts";

// One forward-only chain in packages/db/migrations. An applied migration is never edited.
// After the chain, roles.sql (idempotent) grants the privileges on every table, old and new.
// Runs on the direct connection, never through a transaction-mode pooler (docs/adr/driver-e-transacoes.md).
const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set. Copy .env.example to .env or export it.");

const { db, close } = createDatabase(url);
try {
  await migrate(db as Parameters<typeof migrate>[0], { migrationsFolder: new URL("../migrations", import.meta.url).pathname });
  const roles = await readFile(new URL("../roles.sql", import.meta.url), "utf8");
  await db.transaction((tx) => tx.execute(sql.raw(roles)));
  console.log("Migrations and roles applied.");
} finally {
  await close();
}

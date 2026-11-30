import { migrate } from "drizzle-orm/node-postgres/migrator";
import { createDatabase } from "./database.ts";

// One forward-only chain in packages/db/migrations. An applied migration is never edited.
const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set.");

const { db, close } = createDatabase(url);
try {
  await migrate(db as Parameters<typeof migrate>[0], { migrationsFolder: new URL("../migrations", import.meta.url).pathname });
} finally {
  await close();
}

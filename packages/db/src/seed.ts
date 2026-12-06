import { readFile } from "node:fs/promises";
import { sql } from "drizzle-orm";
import { createDatabase } from "./database.ts";

// Applies seed.sql (deterministic, synthetic, idempotent) to a migrated database. Development and preview only.
const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set. Copy .env.example to .env or export it.");
if (process.env.NODE_ENV === "production") {
  throw new Error("The seed never runs in production.");
}

const { db, close } = createDatabase(url);
try {
  await db.execute(sql.raw(await readFile(new URL("../seed.sql", import.meta.url), "utf8")));
  console.log("Seed applied.");
} finally {
  await close();
}

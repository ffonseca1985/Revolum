import { defineConfig } from "drizzle-kit";
import { DOMAIN_SCHEMAS, SCHEMA_FILES } from "./src/schemas.ts";

// One migration chain for all five schemas, in the same database.
export default defineConfig({
  dialect: "postgresql",
  schema: SCHEMA_FILES,
  schemaFilter: [...DOMAIN_SCHEMAS],
  out: "./migrations",
  dbCredentials: { url: process.env.DATABASE_URL ?? "postgres://evolum:evolum@localhost:5432/evolum" },
  strict: true,
  verbose: true,
});

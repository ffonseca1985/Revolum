import { pgSchema } from "drizzle-orm/pg-core";

/**
 * PostgreSQL schema `insights`. This domain's tables are declared here (E2) and only here.
 * No other package imports this file; @evolum/db reads it by path to build the single migration chain.
 */
export const insightsSchema = pgSchema("insights");

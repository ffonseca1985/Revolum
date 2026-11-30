import { pgSchema } from "drizzle-orm/pg-core";

/**
 * PostgreSQL schema `content`. This domain's tables are declared here (E2) and only here.
 * No other package imports this file; @evolum/db reads it by path to build the single migration chain.
 */
export const contentSchema = pgSchema("content");

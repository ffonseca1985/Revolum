import { createdAt, uuidPrimaryKey } from "@evolum/db";
import { sql } from "drizzle-orm";
import { check, date, integer, jsonb, pgSchema, primaryKey, text, uuid } from "drizzle-orm/pg-core";

/**
 * PostgreSQL schema `insights`. This domain's tables are declared here (E2) and only here.
 * No other package imports this file; @evolum/db reads it by path to build the single migration chain.
 * Aggregates only: no table here has a person's id. The views of §7.1 arrive with the metrics (E15).
 */
export const insightsSchema = pgSchema("insights");

/** Anonymous counts: no free text, no user id, no cohort id in the payload. */
export const appEvent = insightsSchema.table(
  "app_event",
  {
    id: uuidPrimaryKey(),
    type: text("type").notNull(),
    day: date("day", { mode: "string" }).notNull(),
    payload: jsonb("payload").notNull().default(sql`'{}'::jsonb`),
    createdAt: createdAt(),
  },
  () => [
    check("app_event_type", sql`type IN ('sync_batch', 'offline_used')`),
    check("app_event_payload_anonymous", sql`jsonb_typeof(payload) = 'object' AND NOT (payload ?| ARRAY['user_id', 'cohort_id'])`),
  ],
);

/** How many times the help screen was shown per day, nothing else. */
export const careCounter = insightsSchema.table(
  "care_counter",
  {
    day: date("day", { mode: "string" }).primaryKey(),
    count: integer("count").notNull().default(0),
  },
  () => [check("care_counter_count", sql`count >= 0`)],
);

/**
 * The Facilitator panel's weekly picture, already in bands with RN-70 suppression. The panel reads only this.
 * Deleting the cohort deletes its snapshots (RN-78): the cross-schema migration holds that foreign key.
 */
export const cohortWeeklySnapshot = insightsSchema.table(
  "cohort_weekly_snapshot",
  {
    cohortId: uuid("cohort_id").notNull(),
    weekStart: date("week_start", { mode: "string" }).notNull(),
    payload: jsonb("payload").notNull(),
    createdAt: createdAt(),
  },
  (t) => [primaryKey({ columns: [t.cohortId, t.weekStart] })],
);

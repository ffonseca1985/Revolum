import { createdAt, userId, uuidPrimaryKey } from "@evolum/db";
import { sql } from "drizzle-orm";
import { boolean, check, date, foreignKey, index, integer, pgSchema, primaryKey, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";

/**
 * PostgreSQL schema `economy`. This domain's tables are declared here (E2) and only here.
 * No other package imports this file; @evolum/db reads it by path to build the single migration chain.
 * The only unit is XP; there is no currency (I33, RN-01). Foreign keys to `identity.user` live in the
 * hand-written cross-schema migration.
 */
export const economySchema = pgSchema("economy");

const tz = { withTimezone: true } as const;

/** Versioned, fixed values (RN-06). The CHECKs are the database half of the regime gates (RN-05, I7). */
export const rewardRule = economySchema.table(
  "reward_rule",
  {
    code: text("code").notNull(),
    version: integer("version").notNull(),
    xp: integer("xp").notNull(),
    period: text("period").notNull(),
    allowedRegimes: text("allowed_regimes").array().notNull(),
    allowedActivityKinds: text("allowed_activity_kinds").array().notNull(),
    active: boolean("active").notNull().default(true),
    createdAt: createdAt(),
  },
  (t) => [
    primaryKey({ columns: [t.code, t.version] }),
    check("reward_rule_code", sql`code IN ('lesson_completed', 'review_done')`),
    check("reward_rule_version", sql`version >= 1`),
    check("reward_rule_xp", sql`xp > 0`),
    check("reward_rule_period", sql`period IN ('once', 'daily')`),
    check("reward_rule_allowed_regimes", sql`allowed_regimes <@ ARRAY['techne', 'ethos']::text[]`),
    check("reward_rule_allowed_activity_kinds", sql`allowed_activity_kinds <@ ARRAY['knowledge']::text[]`),
  ],
);

/** Idempotency (RN-08): one grant per (user, rule, subject, period) and per source event. */
export const rewardGrant = economySchema.table(
  "reward_grant",
  {
    id: uuidPrimaryKey(),
    userId: userId().notNull(),
    ruleCode: text("rule_code").notNull(),
    ruleVersion: integer("rule_version").notNull(),
    /** `'{path_code}:{day_number}'` for lesson_completed, `competency.code` for review_done. */
    subjectId: text("subject_id").notNull(),
    /** `'once'` or the local date `YYYY-MM-DD`. */
    periodKey: text("period_key").notNull(),
    sourceEventId: uuid("source_event_id").notNull(),
    capped: boolean("capped").notNull().default(false),
    createdAt: createdAt(),
  },
  (t) => [
    unique("reward_grant_once_per_period").on(t.userId, t.ruleCode, t.subjectId, t.periodKey),
    unique("reward_grant_source_event").on(t.sourceEventId),
    foreignKey({ name: "reward_grant_rule_fk", columns: [t.ruleCode, t.ruleVersion], foreignColumns: [rewardRule.code, rewardRule.version] }),
  ],
);

/** Append-only (I16): the app role may only INSERT and SELECT. A wrong entry is reversed, never edited (RN-09). */
export const ledgerEntry = economySchema.table(
  "ledger_entry",
  {
    id: uuidPrimaryKey(),
    userId: userId().notNull(),
    amount: integer("amount").notNull(),
    kind: text("kind").notNull(),
    rewardGrantId: uuid("reward_grant_id"),
    reversesEntryId: uuid("reverses_entry_id"),
    createdAt: createdAt(),
  },
  (t) => [
    index("ledger_entry_user_id_idx").on(t.userId),
    unique("ledger_entry_reward_grant").on(t.rewardGrantId),
    unique("ledger_entry_reverses_entry").on(t.reversesEntryId),
    foreignKey({ name: "ledger_entry_reward_grant_fk", columns: [t.rewardGrantId], foreignColumns: [rewardGrant.id] }),
    foreignKey({ name: "ledger_entry_reverses_entry_fk", columns: [t.reversesEntryId], foreignColumns: [t.id] }),
    check("ledger_entry_amount", sql`amount <> 0`),
    check(
      "ledger_entry_kind",
      sql`(kind = 'reward' AND amount > 0 AND reward_grant_id IS NOT NULL AND reverses_entry_id IS NULL)
        OR (kind = 'reversal' AND reverses_entry_id IS NOT NULL)`,
    ),
  ],
);

/** Cache of the ledger sum (RN-10). */
export const xpBalance = economySchema.table(
  "xp_balance",
  {
    userId: userId().primaryKey(),
    amount: integer("amount").notNull().default(0),
    updatedAt: timestamp("updated_at", tz).notNull().defaultNow(),
  },
  () => [check("xp_balance_amount", sql`amount >= 0`)],
);

/** Daily cap (RN-04), applied by a conditional UPDATE in the grant's transaction. */
export const dailyXp = economySchema.table(
  "daily_xp",
  {
    userId: userId().notNull(),
    day: date("day", { mode: "string" }).notNull(),
    amount: integer("amount").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.userId, t.day] }), check("daily_xp_amount", sql`amount BETWEEN 0 AND 50`)],
);

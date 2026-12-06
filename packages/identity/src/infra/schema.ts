import { createdAt, userId, uuidPrimaryKey } from "@evolum/db";
import { sql } from "drizzle-orm";
import { boolean, check, index, integer, pgSchema, primaryKey, smallint, text, timestamp } from "drizzle-orm/pg-core";

/**
 * PostgreSQL schema `identity`. This domain's tables are declared here (E2) and only here.
 * No other package imports this file; @evolum/db reads it by path to build the single migration chain.
 * Foreign keys from other schemas to `identity.user` live in a hand-written migration (docs/adr/persistencia.md).
 */
export const identitySchema = pgSchema("identity");

const tz = { withTimezone: true } as const;

// Better Auth core tables (user, session, account, verification), in this schema through the adapter's
// `schemaName: "identity"`. Keys are Better Auth's field names; columns are snake_case.
// Deviation from Better Auth's generator: `email` is nullable (§7.1). See docs/adr/identificador-de-pessoa.md.

export const user = identitySchema.table("user", {
  id: userId("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: createdAt(),
  updatedAt: timestamp("updated_at", tz).notNull().defaultNow(),
});

export const session = identitySchema.table(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at", tz).notNull(),
    token: text("token").notNull().unique(),
    createdAt: createdAt(),
    updatedAt: timestamp("updated_at", tz).notNull().defaultNow(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: userId()
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (t) => [index("session_user_id_idx").on(t.userId)],
);

export const account = identitySchema.table(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: userId()
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", tz),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", tz),
    scope: text("scope"),
    password: text("password"),
    createdAt: createdAt(),
    updatedAt: timestamp("updated_at", tz).notNull().defaultNow(),
  },
  (t) => [index("account_user_id_idx").on(t.userId)],
);

export const verification = identitySchema.table(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at", tz).notNull(),
    createdAt: createdAt(),
    updatedAt: timestamp("updated_at", tz).notNull().defaultNow(),
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)],
);

/** Preferences mirrored from the device (RNF-06) and the 18+ declaration (I17). 1:1 with `user`. */
export const profile = identitySchema.table(
  "profile",
  {
    userId: userId()
      .primaryKey()
      .references(() => user.id, { onDelete: "cascade" }),
    adultDeclaredAt: timestamp("adult_declared_at", tz).notNull(),
    timezone: text("timezone").notNull().default("America/Sao_Paulo"),
    fontScale: text("font_scale").notNull().default("base"),
    audioOn: boolean("audio_on").notNull().default(false),
    highContrast: boolean("high_contrast").notNull().default(false),
    dataSaver: boolean("data_saver").notNull().default(false),
    calmMode: boolean("calm_mode").notNull().default(false),
    weeklyGoal: smallint("weekly_goal").notNull().default(3),
    restWeekday: smallint("rest_weekday"),
    preferredHour: smallint("preferred_hour"),
    /** Smallest `profile_started_at` received; only goes down (RN-76). */
    localStartedAt: timestamp("local_started_at", tz),
    createdAt: createdAt(),
  },
  () => [
    check("profile_font_scale", sql`font_scale IN ('base', 'large', 'larger')`),
    check("profile_weekly_goal", sql`weekly_goal BETWEEN 1 AND 7`),
    check("profile_rest_weekday", sql`rest_weekday BETWEEN 0 AND 6`),
    check("profile_preferred_hour", sql`preferred_hour BETWEEN 0 AND 23`),
  ],
);

export const roleAssignment = identitySchema.table(
  "role_assignment",
  {
    userId: userId()
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    role: text("role").notNull(),
    createdAt: createdAt(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.role] }), check("role_assignment_role", sql`role IN ('learner', 'facilitator', 'operator')`)],
);

/** Append-only: the app role has no UPDATE or DELETE here (roles.sql). */
export const consent = identitySchema.table(
  "consent",
  {
    id: uuidPrimaryKey(),
    userId: userId()
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    purpose: text("purpose").notNull(),
    textVersion: text("text_version").notNull(),
    grantedAt: timestamp("granted_at", tz).notNull().defaultNow(),
    revokedAt: timestamp("revoked_at", tz),
  },
  (t) => [
    index("consent_user_id_idx").on(t.userId),
    check("consent_purpose", sql`purpose IN ('termos_uso', 'politica_privacidade', 'participacao_turma')`),
    check("consent_revoked_after_granted", sql`revoked_at IS NULL OR revoked_at >= granted_at`),
  ],
);

/** Fixed one-minute window (RNF-07). `key_hash` is a salted hash of route + user id or IP; rows live 24 h. */
export const rateLimitBucket = identitySchema.table(
  "rate_limit_bucket",
  {
    keyHash: text("key_hash").notNull(),
    windowStart: timestamp("window_start", tz).notNull(),
    count: integer("count").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.keyHash, t.windowStart] }), check("rate_limit_bucket_count", sql`count >= 0`)],
);

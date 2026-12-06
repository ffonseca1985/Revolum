import { createdAt, userId, uuidPrimaryKey } from "@evolum/db";
import { sql } from "drizzle-orm";
import { bigint, boolean, check, date, index, pgSchema, primaryKey, smallint, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";

/**
 * PostgreSQL schema `learning`. This domain's tables are declared here (E2) and only here.
 * No other package imports this file; @evolum/db reads it by path to build the single migration chain.
 * Foreign keys to `identity.user` and to `content` tables live in the hand-written migration
 * `packages/db/migrations/*_cross_schema_constraints.sql` (docs/adr/persistencia.md).
 */
export const learningSchema = pgSchema("learning");

const tz = { withTimezone: true } as const;

/** One lesson or review attempt. The id is the client's `client_event_id` (UUIDv7): insert with ON CONFLICT DO NOTHING. */
export const attempt = learningSchema.table(
  "attempt",
  {
    id: uuid("id").primaryKey(),
    userId: userId().notNull(),
    /** Null in a standalone review (`kind: review`). */
    lessonVersionId: uuid("lesson_version_id"),
    kind: text("kind").notNull(),
    variant: text("variant"),
    startedAt: timestamp("started_at", tz).notNull(),
    completedAt: timestamp("completed_at", tz).notNull(),
    origin: text("origin").notNull(),
    createdAt: createdAt(),
  },
  (t) => [
    index("attempt_user_id_idx").on(t.userId),
    check("attempt_origin", sql`origin IN ('online', 'offline_sync')`),
    check(
      "attempt_kind_variant",
      sql`(kind = 'lesson' AND variant IN ('full', 'short') AND lesson_version_id IS NOT NULL)
        OR (kind = 'review' AND variant IS NULL AND lesson_version_id IS NULL)`,
    ),
  ],
);

/** First answer per slot (RN-28), knowledge Items only. Slot 99 is the Review position (RN-03). */
export const answer = learningSchema.table(
  "answer",
  {
    attemptId: uuid("attempt_id")
      .notNull()
      .references(() => attempt.id, { onDelete: "cascade" }),
    slot: smallint("slot").notNull(),
    purpose: text("purpose").notNull(),
    competencyId: uuid("competency_id").notNull(),
    /** `template_code@version` or `authored_item.id`. */
    itemRef: text("item_ref").notNull(),
    /** RN-24: fnv1a32 output, 0..4294967295, so it needs a bigint. */
    seed: bigint("seed", { mode: "number" }),
    responseRaw: text("response_raw").notNull(),
    responseNormalized: text("response_normalized"),
    dontKnow: boolean("dont_know").notNull().default(false),
    isCorrect: boolean("is_correct").notNull(),
    errorCode: text("error_code"),
    assessmentRole: text("assessment_role").notNull().default("none"),
  },
  (t) => [
    primaryKey({ columns: [t.attemptId, t.slot] }),
    check("answer_slot", sql`slot BETWEEN 0 AND 99`),
    check("answer_purpose", sql`(purpose = 'review') = (slot = 99) AND purpose IN ('core', 'review')`),
    check("answer_seed", sql`seed BETWEEN 0 AND 4294967295`),
    check("answer_assessment_role", sql`assessment_role IN ('none', 'pre', 'post') AND (purpose = 'core' OR assessment_role = 'none')`),
    check("answer_dont_know", sql`NOT (dont_know AND is_correct)`),
  ],
);

export const competencyState = learningSchema.table(
  "competency_state",
  {
    userId: userId().notNull(),
    competencyId: uuid("competency_id").notNull(),
    correctDays: date("correct_days", { mode: "string" }).array().notNull().default(sql`'{}'::date[]`),
    masteredAt: timestamp("mastered_at", tz),
    intervalStep: smallint("interval_step").notNull().default(0),
    nextReviewOn: date("next_review_on", { mode: "string" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.competencyId] }), check("competency_state_interval_step", sql`interval_step BETWEEN 0 AND 5`)],
);

/** Mission status only, never text (RN-38). The id is the client's `client_event_id`. */
export const missionLog = learningSchema.table(
  "mission_log",
  {
    id: uuid("id").primaryKey(),
    userId: userId().notNull(),
    /** The stable Mission (`content.mission`), never a version (RN-39). */
    missionId: uuid("mission_id").notNull(),
    status: text("status").notNull(),
    occurredAt: timestamp("occurred_at", tz).notNull(),
    createdAt: createdAt(),
  },
  (t) => [index("mission_log_user_id_idx").on(t.userId), check("mission_log_status", sql`status IN ('fiz', 'tentei', 'nao_deu')`)],
);

/**
 * Outbox, written in the same transaction as the fact. Carries `regime`, `activity_kind` and `confessional`
 * so economy never reads content (boundary 4).
 */
export const learningEvent = learningSchema.table(
  "learning_event",
  {
    id: uuidPrimaryKey(),
    userId: userId().notNull(),
    type: text("type").notNull(),
    subjectId: text("subject_id").notNull(),
    regime: text("regime"),
    activityKind: text("activity_kind"),
    confessional: boolean("confessional").notNull().default(false),
    origin: text("origin").notNull(),
    occurredOn: date("occurred_on", { mode: "string" }).notNull(),
    processedAt: timestamp("processed_at", tz),
    createdAt: createdAt(),
  },
  (t) => [
    index("learning_event_user_id_idx").on(t.userId),
    check("learning_event_type", sql`type IN ('lesson_completed', 'review_done', 'mastery_reached', 'mission_status')`),
    check("learning_event_regime", sql`regime IN ('techne', 'ethos', 'estudo_fe', 'pratica_fe')`),
    check("learning_event_activity_kind", sql`activity_kind IN ('knowledge', 'discernment', 'contemplative_practice')`),
    check("learning_event_origin", sql`origin IN ('lesson', 'review', 'mission')`),
  ],
);

export const graduation = learningSchema.table(
  "graduation",
  {
    userId: userId().notNull(),
    pathId: uuid("path_id").notNull(),
    choice: text("choice").notNull(),
    graduatedOn: date("graduated_on", { mode: "string" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.pathId] }), check("graduation_choice", sql`choice IN ('next_path', 'without_app')`)],
);

/**
 * A Facilitator's group. Deleting the Facilitator's user deletes the cohort, its members, its circle
 * attendance and its weekly snapshots (RN-78): the cascades are in the cross-schema migration.
 */
export const cohort = learningSchema.table(
  "cohort",
  {
    id: uuidPrimaryKey(),
    /** Six characters from an alphabet without 0, O, 1, I and L (RF-31). */
    code: text("code").notNull().unique(),
    name: text("name").notNull(),
    city: text("city"),
    facilitatorUserId: userId("facilitator_user_id").notNull(),
    currentWeek: smallint("current_week").notNull().default(1),
    createdAt: createdAt(),
  },
  (t) => [
    index("cohort_facilitator_user_id_idx").on(t.facilitatorUserId),
    check("cohort_code", sql`code ~ '^[2-9A-HJKMNP-Z]{6}$'`),
    check("cohort_current_week", sql`current_week BETWEEN 1 AND 3`),
  ],
);

export const cohortMember = learningSchema.table(
  "cohort_member",
  {
    cohortId: uuid("cohort_id")
      .notNull()
      .references(() => cohort.id, { onDelete: "cascade" }),
    userId: userId().notNull(),
    joinedAt: timestamp("joined_at", tz).notNull().defaultNow(),
  },
  // One cohort per person in the MVP.
  (t) => [primaryKey({ columns: [t.cohortId, t.userId] }), unique("cohort_member_one_cohort_per_user").on(t.userId)],
);

/** A head count per circle meeting, never names. */
export const circleAttendance = learningSchema.table(
  "circle_attendance",
  {
    id: uuidPrimaryKey(),
    cohortId: uuid("cohort_id")
      .notNull()
      .references(() => cohort.id, { onDelete: "cascade" }),
    metOn: date("met_on", { mode: "string" }).notNull(),
    presentCount: smallint("present_count").notNull(),
    createdAt: createdAt(),
  },
  (t) => [index("circle_attendance_cohort_id_idx").on(t.cohortId), check("circle_attendance_present_count", sql`present_count >= 0`)],
);

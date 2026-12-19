import { createdAt, uuidPrimaryKey } from "@evolum/db";
import { sql } from "drizzle-orm";
import { boolean, check, index, integer, jsonb, pgSchema, primaryKey, smallint, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";

/**
 * PostgreSQL schema `content`. This domain's tables are declared here (E2) and only here.
 * No other package imports this file; @evolum/db reads it by path to build the single migration chain.
 * Immutable after import: the app role may SELECT and INSERT, never UPDATE or DELETE (roles.sql).
 * What lives only in the pack (stories, faith practices, reflections, Jewish-tradition blocks, the map,
 * Protocol P screens) has no table here (RN-84).
 */
export const contentSchema = pgSchema("content");

const tz = { withTimezone: true } as const;

export const source = contentSchema.table(
  "source",
  {
    id: uuidPrimaryKey(),
    code: text("code").notNull().unique(),
    tradition: text("tradition").notNull(),
    title: text("title").notNull(),
    edition: text("edition"),
    translator: text("translator"),
    licenseStatus: text("license_status").notNull(),
    licenseNotes: text("license_notes"),
    createdAt: createdAt(),
  },
  () => [check("source_tradition", sql`tradition IN ('biblia', 'judaica', 'crista', 'filosofia', 'ciencia', 'evolum')`)],
);

export const competency = contentSchema.table(
  "competency",
  {
    id: uuidPrimaryKey(),
    code: text("code").notNull().unique(),
    axis: text("axis").notNull(),
    labelPt: text("label_pt").notNull(),
    /** RN-29: at least one Template or six published authored Items. Computed at import. */
    reviewable: boolean("reviewable").notNull().default(false),
    createdAt: createdAt(),
  },
  () => [check("competency_axis", sql`axis IN ('M', '$', 'E', 'C', 'A', 'D')`)],
);

/** RN-34a: a published (code, version) is never deleted nor edited. Levels: Nm (N−) and N0 to N6 (RN-136). */
export const itemTemplate = contentSchema.table(
  "item_template",
  {
    id: uuidPrimaryKey(),
    code: text("code").notNull(),
    version: integer("version").notNull(),
    competencyId: uuid("competency_id")
      .notNull()
      .references(() => competency.id),
    level: text("level").notNull(),
    generatorKey: text("generator_key").notNull(),
    codeHash: text("code_hash").notNull(),
    createdAt: createdAt(),
  },
  (t) => [
    unique("item_template_code_version").on(t.code, t.version),
    check("item_template_version", sql`version >= 1`),
    check("item_template_level", sql`level IN ('Nm', 'N0', 'N1', 'N2', 'N3', 'N4', 'N5', 'N6')`),
  ],
);

export const path = contentSchema.table("path", {
  id: uuidPrimaryKey(),
  code: text("code").notNull().unique(),
  title: text("title").notNull(),
  createdAt: createdAt(),
});

export const lessonVersion = contentSchema.table(
  "lesson_version",
  {
    id: uuidPrimaryKey(),
    pathId: uuid("path_id")
      .notNull()
      .references(() => path.id),
    dayNumber: smallint("day_number").notNull(),
    kind: text("kind").notNull(),
    contentHash: text("content_hash").notNull(),
    regime: text("regime"),
    confessional: boolean("confessional").notNull().default(false),
    axes: text("axes").array().notNull().default(sql`'{}'::text[]`),
    competencyIds: uuid("competency_ids").array().notNull().default(sql`'{}'::uuid[]`),
    knowledgeItemCount: smallint("knowledge_item_count").notNull(),
    shortSlots: smallint("short_slots").array().notNull().default(sql`'{}'::smallint[]`),
    /** True when the Day has `topic: perdao`; the name does not say the topic (RN-102). */
    sensitiveTopic: boolean("sensitive_topic").notNull().default(false),
    packUrl: text("pack_url").notNull(),
    importedAt: timestamp("imported_at", tz).notNull().defaultNow(),
  },
  (t) => [
    unique("lesson_version_day_hash").on(t.pathId, t.dayNumber, t.contentHash),
    check("lesson_version_day_number", sql`day_number >= 1`),
    check("lesson_version_kind", sql`kind IN ('lesson', 'rest')`),
    check("lesson_version_axes", sql`axes <@ ARRAY['M', '$', 'E', 'C', 'A', 'D']::text[]`),
    // RN-27: a rest Day has no regime and no knowledge Items; a lesson is techne or ethos with at least 3.
    check(
      "lesson_version_kind_regime",
      sql`(kind = 'rest' AND regime IS NULL AND knowledge_item_count = 0)
        OR (kind = 'lesson' AND regime IN ('techne', 'ethos') AND knowledge_item_count >= 3)`,
    ),
  ],
);

export const authoredItem = contentSchema.table(
  "authored_item",
  {
    id: uuidPrimaryKey(),
    lessonVersionId: uuid("lesson_version_id")
      .notNull()
      .references(() => lessonVersion.id),
    slot: smallint("slot").notNull(),
    competencyId: uuid("competency_id")
      .notNull()
      .references(() => competency.id),
    activityKind: text("activity_kind").notNull(),
    /** Null for `discernment`: it has no answer key (RN-25). */
    answerKey: jsonb("answer_key"),
    createdAt: createdAt(),
  },
  (t) => [
    index("authored_item_lesson_version_id_idx").on(t.lessonVersionId),
    check("authored_item_activity_kind", sql`activity_kind IN ('knowledge', 'discernment')`),
    check("authored_item_answer_key", sql`(activity_kind = 'knowledge') = (answer_key IS NOT NULL)`),
  ],
);

/** The server derives coverage (RN-02) and the assessment role (RF-34) from here. Slot 99 is the Review position and never appears here (RN-03). */
export const lessonSlot = contentSchema.table(
  "lesson_slot",
  {
    lessonVersionId: uuid("lesson_version_id")
      .notNull()
      .references(() => lessonVersion.id),
    slot: smallint("slot").notNull(),
    itemType: text("item_type").notNull(),
    activityKind: text("activity_kind").notNull(),
    competencyId: uuid("competency_id")
      .notNull()
      .references(() => competency.id),
    source: text("source").notNull(),
    templateCode: text("template_code"),
    templateVersion: integer("template_version"),
    authoredItemId: uuid("authored_item_id").references(() => authoredItem.id),
    assessmentRole: text("assessment_role").notNull().default("none"),
  },
  (t) => [
    primaryKey({ columns: [t.lessonVersionId, t.slot] }),
    check("lesson_slot_slot", sql`slot BETWEEN 0 AND 98`),
    check("lesson_slot_item_type", sql`item_type IN ('numeric', 'choice', 'true_false_reason', 'sequence')`),
    check("lesson_slot_activity_kind", sql`activity_kind IN ('knowledge', 'discernment')`),
    check("lesson_slot_assessment_role", sql`assessment_role IN ('none', 'pre', 'post')`),
    check(
      "lesson_slot_source",
      sql`(source = 'template' AND template_code IS NOT NULL AND template_version IS NOT NULL AND authored_item_id IS NULL)
        OR (source = 'authored' AND authored_item_id IS NOT NULL AND template_code IS NULL AND template_version IS NULL)`,
    ),
  ],
);

/** RN-39: the stable Mission of a Day. `mission_log` and the Root point here, never to a version. */
export const mission = contentSchema.table(
  "mission",
  {
    id: uuidPrimaryKey(),
    code: text("code").notNull().unique(),
    pathId: uuid("path_id")
      .notNull()
      .references(() => path.id),
    dayNumber: smallint("day_number").notNull(),
    createdAt: createdAt(),
  },
  (t) => [unique("mission_path_day").on(t.pathId, t.dayNumber)],
);

export const missionVersion = contentSchema.table(
  "mission_version",
  {
    id: uuidPrimaryKey(),
    missionId: uuid("mission_id")
      .notNull()
      .references(() => mission.id),
    lessonVersionId: uuid("lesson_version_id")
      .notNull()
      .references(() => lessonVersion.id),
    religiousComponent: text("religious_component").notNull().default("none"),
    requiresContact: boolean("requires_contact").notNull().default(false),
    createdAt: createdAt(),
  },
  (t) => [
    unique("mission_version_mission_lesson").on(t.missionId, t.lessonVersionId),
    check("mission_version_religious_component", sql`religious_component IN ('none', 'optional')`),
  ],
);

/** Copy of the review signatures in the content files, for blocks imported to the server only (RN-84). */
export const review = contentSchema.table(
  "review",
  {
    id: uuidPrimaryKey(),
    lessonVersionId: uuid("lesson_version_id")
      .notNull()
      .references(() => lessonVersion.id),
    domain: text("domain").notNull(),
    reviewerName: text("reviewer_name").notNull(),
    reviewerRegistry: text("reviewer_registry"),
    reviewedAt: timestamp("reviewed_at", tz).notNull(),
    blockHash: text("block_hash").notNull(),
    approvalRef: text("approval_ref").notNull(),
    createdAt: createdAt(),
  },
  (t) => [
    index("review_lesson_version_id_idx").on(t.lessonVersionId),
    check(
      "review_domain",
      sql`domain IN ('math_education', 'finance', 'mental_health', 'biblical_evangelical', 'biblical_catholic', 'biblical_pentecostal', 'jewish', 'plain_language', 'history', 'early_education', 'business_law')`,
    ),
  ],
);

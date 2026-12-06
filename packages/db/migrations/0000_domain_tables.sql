CREATE SCHEMA "identity";
--> statement-breakpoint
CREATE SCHEMA "content";
--> statement-breakpoint
CREATE SCHEMA "learning";
--> statement-breakpoint
CREATE SCHEMA "economy";
--> statement-breakpoint
CREATE SCHEMA "insights";
--> statement-breakpoint
CREATE TABLE "identity"."account" (
	"id" text PRIMARY KEY NOT NULL,
	"account_id" text NOT NULL,
	"provider_id" text NOT NULL,
	"user_id" text NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"id_token" text,
	"access_token_expires_at" timestamp with time zone,
	"refresh_token_expires_at" timestamp with time zone,
	"scope" text,
	"password" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "identity"."consent" (
	"id" uuid PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"purpose" text NOT NULL,
	"text_version" text NOT NULL,
	"granted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"revoked_at" timestamp with time zone,
	CONSTRAINT "consent_purpose" CHECK (purpose IN ('termos_uso', 'politica_privacidade', 'participacao_turma')),
	CONSTRAINT "consent_revoked_after_granted" CHECK (revoked_at IS NULL OR revoked_at >= granted_at)
);
--> statement-breakpoint
CREATE TABLE "identity"."profile" (
	"user_id" text PRIMARY KEY NOT NULL,
	"adult_declared_at" timestamp with time zone NOT NULL,
	"timezone" text DEFAULT 'America/Sao_Paulo' NOT NULL,
	"font_scale" text DEFAULT 'base' NOT NULL,
	"audio_on" boolean DEFAULT false NOT NULL,
	"high_contrast" boolean DEFAULT false NOT NULL,
	"data_saver" boolean DEFAULT false NOT NULL,
	"calm_mode" boolean DEFAULT false NOT NULL,
	"weekly_goal" smallint DEFAULT 3 NOT NULL,
	"rest_weekday" smallint,
	"preferred_hour" smallint,
	"local_started_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "profile_font_scale" CHECK (font_scale IN ('base', 'large', 'larger')),
	CONSTRAINT "profile_weekly_goal" CHECK (weekly_goal BETWEEN 1 AND 7),
	CONSTRAINT "profile_rest_weekday" CHECK (rest_weekday BETWEEN 0 AND 6),
	CONSTRAINT "profile_preferred_hour" CHECK (preferred_hour BETWEEN 0 AND 23)
);
--> statement-breakpoint
CREATE TABLE "identity"."rate_limit_bucket" (
	"key_hash" text NOT NULL,
	"window_start" timestamp with time zone NOT NULL,
	"count" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "rate_limit_bucket_key_hash_window_start_pk" PRIMARY KEY("key_hash","window_start"),
	CONSTRAINT "rate_limit_bucket_count" CHECK (count >= 0)
);
--> statement-breakpoint
CREATE TABLE "identity"."role_assignment" (
	"user_id" text NOT NULL,
	"role" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "role_assignment_user_id_role_pk" PRIMARY KEY("user_id","role"),
	CONSTRAINT "role_assignment_role" CHECK (role IN ('learner', 'facilitator', 'operator'))
);
--> statement-breakpoint
CREATE TABLE "identity"."session" (
	"id" text PRIMARY KEY NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"token" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"user_id" text NOT NULL,
	CONSTRAINT "session_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "identity"."user" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text,
	"email_verified" boolean DEFAULT false NOT NULL,
	"image" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "identity"."verification" (
	"id" text PRIMARY KEY NOT NULL,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "content"."authored_item" (
	"id" uuid PRIMARY KEY NOT NULL,
	"lesson_version_id" uuid NOT NULL,
	"slot" smallint NOT NULL,
	"competency_id" uuid NOT NULL,
	"activity_kind" text NOT NULL,
	"answer_key" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "authored_item_activity_kind" CHECK (activity_kind IN ('knowledge', 'discernment')),
	CONSTRAINT "authored_item_answer_key" CHECK ((activity_kind = 'knowledge') = (answer_key IS NOT NULL))
);
--> statement-breakpoint
CREATE TABLE "content"."competency" (
	"id" uuid PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"axis" text NOT NULL,
	"label_pt" text NOT NULL,
	"reviewable" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "competency_code_unique" UNIQUE("code"),
	CONSTRAINT "competency_axis" CHECK (axis IN ('M', '$', 'E', 'C', 'A', 'D'))
);
--> statement-breakpoint
CREATE TABLE "content"."item_template" (
	"id" uuid PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"version" integer NOT NULL,
	"competency_id" uuid NOT NULL,
	"level" text NOT NULL,
	"generator_key" text NOT NULL,
	"code_hash" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "item_template_code_version" UNIQUE("code","version"),
	CONSTRAINT "item_template_version" CHECK (version >= 1),
	CONSTRAINT "item_template_level" CHECK (level IN ('N0', 'N1', 'N2', 'N3', 'N4', 'N5', 'N6'))
);
--> statement-breakpoint
CREATE TABLE "content"."lesson_slot" (
	"lesson_version_id" uuid NOT NULL,
	"slot" smallint NOT NULL,
	"item_type" text NOT NULL,
	"activity_kind" text NOT NULL,
	"competency_id" uuid NOT NULL,
	"source" text NOT NULL,
	"template_code" text,
	"template_version" integer,
	"authored_item_id" uuid,
	"assessment_role" text DEFAULT 'none' NOT NULL,
	CONSTRAINT "lesson_slot_lesson_version_id_slot_pk" PRIMARY KEY("lesson_version_id","slot"),
	CONSTRAINT "lesson_slot_slot" CHECK (slot BETWEEN 0 AND 98),
	CONSTRAINT "lesson_slot_item_type" CHECK (item_type IN ('numeric', 'choice', 'true_false_reason', 'sequence')),
	CONSTRAINT "lesson_slot_activity_kind" CHECK (activity_kind IN ('knowledge', 'discernment')),
	CONSTRAINT "lesson_slot_assessment_role" CHECK (assessment_role IN ('none', 'pre', 'post')),
	CONSTRAINT "lesson_slot_source" CHECK ((source = 'template' AND template_code IS NOT NULL AND template_version IS NOT NULL AND authored_item_id IS NULL)
        OR (source = 'authored' AND authored_item_id IS NOT NULL AND template_code IS NULL AND template_version IS NULL))
);
--> statement-breakpoint
CREATE TABLE "content"."lesson_version" (
	"id" uuid PRIMARY KEY NOT NULL,
	"path_id" uuid NOT NULL,
	"day_number" smallint NOT NULL,
	"kind" text NOT NULL,
	"content_hash" text NOT NULL,
	"regime" text,
	"confessional" boolean DEFAULT false NOT NULL,
	"axes" text[] DEFAULT '{}'::text[] NOT NULL,
	"competency_ids" uuid[] DEFAULT '{}'::uuid[] NOT NULL,
	"knowledge_item_count" smallint NOT NULL,
	"short_slots" smallint[] DEFAULT '{}'::smallint[] NOT NULL,
	"sensitive_topic" boolean DEFAULT false NOT NULL,
	"pack_url" text NOT NULL,
	"imported_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "lesson_version_day_hash" UNIQUE("path_id","day_number","content_hash"),
	CONSTRAINT "lesson_version_day_number" CHECK (day_number >= 1),
	CONSTRAINT "lesson_version_kind" CHECK (kind IN ('lesson', 'rest')),
	CONSTRAINT "lesson_version_axes" CHECK (axes <@ ARRAY['M', '$', 'E', 'C', 'A', 'D']::text[]),
	CONSTRAINT "lesson_version_kind_regime" CHECK ((kind = 'rest' AND regime IS NULL AND knowledge_item_count = 0)
        OR (kind = 'lesson' AND regime IN ('techne', 'ethos') AND knowledge_item_count >= 3))
);
--> statement-breakpoint
CREATE TABLE "content"."mission" (
	"id" uuid PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"path_id" uuid NOT NULL,
	"day_number" smallint NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "mission_code_unique" UNIQUE("code"),
	CONSTRAINT "mission_path_day" UNIQUE("path_id","day_number")
);
--> statement-breakpoint
CREATE TABLE "content"."mission_version" (
	"id" uuid PRIMARY KEY NOT NULL,
	"mission_id" uuid NOT NULL,
	"lesson_version_id" uuid NOT NULL,
	"religious_component" text DEFAULT 'none' NOT NULL,
	"requires_contact" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "mission_version_mission_lesson" UNIQUE("mission_id","lesson_version_id"),
	CONSTRAINT "mission_version_religious_component" CHECK (religious_component IN ('none', 'optional'))
);
--> statement-breakpoint
CREATE TABLE "content"."path" (
	"id" uuid PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"title" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "path_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "content"."review" (
	"id" uuid PRIMARY KEY NOT NULL,
	"lesson_version_id" uuid NOT NULL,
	"domain" text NOT NULL,
	"reviewer_name" text NOT NULL,
	"reviewer_registry" text,
	"reviewed_at" timestamp with time zone NOT NULL,
	"block_hash" text NOT NULL,
	"approval_ref" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "review_domain" CHECK (domain IN ('math_education', 'finance', 'mental_health', 'biblical_evangelical', 'biblical_catholic', 'biblical_pentecostal', 'jewish', 'plain_language'))
);
--> statement-breakpoint
CREATE TABLE "content"."source" (
	"id" uuid PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"tradition" text NOT NULL,
	"title" text NOT NULL,
	"edition" text,
	"translator" text,
	"license_status" text NOT NULL,
	"license_notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "source_code_unique" UNIQUE("code"),
	CONSTRAINT "source_tradition" CHECK (tradition IN ('biblia', 'judaica', 'crista', 'filosofia', 'ciencia', 'evolum'))
);
--> statement-breakpoint
CREATE TABLE "learning"."answer" (
	"attempt_id" uuid NOT NULL,
	"slot" smallint NOT NULL,
	"purpose" text NOT NULL,
	"competency_id" uuid NOT NULL,
	"item_ref" text NOT NULL,
	"seed" bigint,
	"response_raw" text NOT NULL,
	"response_normalized" text,
	"dont_know" boolean DEFAULT false NOT NULL,
	"is_correct" boolean NOT NULL,
	"error_code" text,
	"assessment_role" text DEFAULT 'none' NOT NULL,
	CONSTRAINT "answer_attempt_id_slot_pk" PRIMARY KEY("attempt_id","slot"),
	CONSTRAINT "answer_slot" CHECK (slot BETWEEN 0 AND 99),
	CONSTRAINT "answer_purpose" CHECK ((purpose = 'review') = (slot = 99) AND purpose IN ('core', 'review')),
	CONSTRAINT "answer_seed" CHECK (seed BETWEEN 0 AND 4294967295),
	CONSTRAINT "answer_assessment_role" CHECK (assessment_role IN ('none', 'pre', 'post') AND (purpose = 'core' OR assessment_role = 'none')),
	CONSTRAINT "answer_dont_know" CHECK (NOT (dont_know AND is_correct))
);
--> statement-breakpoint
CREATE TABLE "learning"."attempt" (
	"id" uuid PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"lesson_version_id" uuid,
	"kind" text NOT NULL,
	"variant" text,
	"started_at" timestamp with time zone NOT NULL,
	"completed_at" timestamp with time zone NOT NULL,
	"origin" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "attempt_origin" CHECK (origin IN ('online', 'offline_sync')),
	CONSTRAINT "attempt_kind_variant" CHECK ((kind = 'lesson' AND variant IN ('full', 'short') AND lesson_version_id IS NOT NULL)
        OR (kind = 'review' AND variant IS NULL AND lesson_version_id IS NULL))
);
--> statement-breakpoint
CREATE TABLE "learning"."circle_attendance" (
	"id" uuid PRIMARY KEY NOT NULL,
	"cohort_id" uuid NOT NULL,
	"met_on" date NOT NULL,
	"present_count" smallint NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "circle_attendance_present_count" CHECK (present_count >= 0)
);
--> statement-breakpoint
CREATE TABLE "learning"."cohort" (
	"id" uuid PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"name" text NOT NULL,
	"city" text,
	"facilitator_user_id" text NOT NULL,
	"current_week" smallint DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "cohort_code_unique" UNIQUE("code"),
	CONSTRAINT "cohort_code" CHECK (code ~ '^[2-9A-HJKMNP-Z]{6}$'),
	CONSTRAINT "cohort_current_week" CHECK (current_week BETWEEN 1 AND 3)
);
--> statement-breakpoint
CREATE TABLE "learning"."cohort_member" (
	"cohort_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "cohort_member_cohort_id_user_id_pk" PRIMARY KEY("cohort_id","user_id"),
	CONSTRAINT "cohort_member_one_cohort_per_user" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "learning"."competency_state" (
	"user_id" text NOT NULL,
	"competency_id" uuid NOT NULL,
	"correct_days" date[] DEFAULT '{}'::date[] NOT NULL,
	"mastered_at" timestamp with time zone,
	"interval_step" smallint DEFAULT 0 NOT NULL,
	"next_review_on" date NOT NULL,
	CONSTRAINT "competency_state_user_id_competency_id_pk" PRIMARY KEY("user_id","competency_id"),
	CONSTRAINT "competency_state_interval_step" CHECK (interval_step BETWEEN 0 AND 5)
);
--> statement-breakpoint
CREATE TABLE "learning"."graduation" (
	"user_id" text NOT NULL,
	"path_id" uuid NOT NULL,
	"choice" text NOT NULL,
	"graduated_on" date NOT NULL,
	CONSTRAINT "graduation_user_id_path_id_pk" PRIMARY KEY("user_id","path_id"),
	CONSTRAINT "graduation_choice" CHECK (choice IN ('next_path', 'without_app'))
);
--> statement-breakpoint
CREATE TABLE "learning"."learning_event" (
	"id" uuid PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"type" text NOT NULL,
	"subject_id" text NOT NULL,
	"regime" text,
	"activity_kind" text,
	"confessional" boolean DEFAULT false NOT NULL,
	"origin" text NOT NULL,
	"occurred_on" date NOT NULL,
	"processed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "learning_event_type" CHECK (type IN ('lesson_completed', 'review_done', 'mastery_reached', 'mission_status')),
	CONSTRAINT "learning_event_regime" CHECK (regime IN ('techne', 'ethos', 'estudo_fe', 'pratica_fe')),
	CONSTRAINT "learning_event_activity_kind" CHECK (activity_kind IN ('knowledge', 'discernment', 'contemplative_practice')),
	CONSTRAINT "learning_event_origin" CHECK (origin IN ('lesson', 'review', 'mission'))
);
--> statement-breakpoint
CREATE TABLE "learning"."mission_log" (
	"id" uuid PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"mission_id" uuid NOT NULL,
	"status" text NOT NULL,
	"occurred_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "mission_log_status" CHECK (status IN ('fiz', 'tentei', 'nao_deu'))
);
--> statement-breakpoint
CREATE TABLE "economy"."daily_xp" (
	"user_id" text NOT NULL,
	"day" date NOT NULL,
	"amount" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "daily_xp_user_id_day_pk" PRIMARY KEY("user_id","day"),
	CONSTRAINT "daily_xp_amount" CHECK (amount BETWEEN 0 AND 50)
);
--> statement-breakpoint
CREATE TABLE "economy"."ledger_entry" (
	"id" uuid PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"amount" integer NOT NULL,
	"kind" text NOT NULL,
	"reward_grant_id" uuid,
	"reverses_entry_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "ledger_entry_reward_grant" UNIQUE("reward_grant_id"),
	CONSTRAINT "ledger_entry_reverses_entry" UNIQUE("reverses_entry_id"),
	CONSTRAINT "ledger_entry_amount" CHECK (amount <> 0),
	CONSTRAINT "ledger_entry_kind" CHECK ((kind = 'reward' AND amount > 0 AND reward_grant_id IS NOT NULL AND reverses_entry_id IS NULL)
        OR (kind = 'reversal' AND reverses_entry_id IS NOT NULL))
);
--> statement-breakpoint
CREATE TABLE "economy"."reward_grant" (
	"id" uuid PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"rule_code" text NOT NULL,
	"rule_version" integer NOT NULL,
	"subject_id" text NOT NULL,
	"period_key" text NOT NULL,
	"source_event_id" uuid NOT NULL,
	"capped" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "reward_grant_once_per_period" UNIQUE("user_id","rule_code","subject_id","period_key"),
	CONSTRAINT "reward_grant_source_event" UNIQUE("source_event_id")
);
--> statement-breakpoint
CREATE TABLE "economy"."reward_rule" (
	"code" text NOT NULL,
	"version" integer NOT NULL,
	"xp" integer NOT NULL,
	"period" text NOT NULL,
	"allowed_regimes" text[] NOT NULL,
	"allowed_activity_kinds" text[] NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "reward_rule_code_version_pk" PRIMARY KEY("code","version"),
	CONSTRAINT "reward_rule_code" CHECK (code IN ('lesson_completed', 'review_done')),
	CONSTRAINT "reward_rule_version" CHECK (version >= 1),
	CONSTRAINT "reward_rule_xp" CHECK (xp > 0),
	CONSTRAINT "reward_rule_period" CHECK (period IN ('once', 'daily')),
	CONSTRAINT "reward_rule_allowed_regimes" CHECK (allowed_regimes <@ ARRAY['techne', 'ethos']::text[]),
	CONSTRAINT "reward_rule_allowed_activity_kinds" CHECK (allowed_activity_kinds <@ ARRAY['knowledge']::text[])
);
--> statement-breakpoint
CREATE TABLE "economy"."xp_balance" (
	"user_id" text PRIMARY KEY NOT NULL,
	"amount" integer DEFAULT 0 NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "xp_balance_amount" CHECK (amount >= 0)
);
--> statement-breakpoint
CREATE TABLE "insights"."app_event" (
	"id" uuid PRIMARY KEY NOT NULL,
	"type" text NOT NULL,
	"day" date NOT NULL,
	"payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "app_event_type" CHECK (type IN ('sync_batch', 'offline_used')),
	CONSTRAINT "app_event_payload_anonymous" CHECK (jsonb_typeof(payload) = 'object' AND NOT (payload ?| ARRAY['user_id', 'cohort_id']))
);
--> statement-breakpoint
CREATE TABLE "insights"."care_counter" (
	"day" date PRIMARY KEY NOT NULL,
	"count" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "care_counter_count" CHECK (count >= 0)
);
--> statement-breakpoint
CREATE TABLE "insights"."cohort_weekly_snapshot" (
	"cohort_id" uuid NOT NULL,
	"week_start" date NOT NULL,
	"payload" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "cohort_weekly_snapshot_cohort_id_week_start_pk" PRIMARY KEY("cohort_id","week_start")
);
--> statement-breakpoint
ALTER TABLE "identity"."account" ADD CONSTRAINT "account_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "identity"."consent" ADD CONSTRAINT "consent_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "identity"."profile" ADD CONSTRAINT "profile_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "identity"."role_assignment" ADD CONSTRAINT "role_assignment_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "identity"."session" ADD CONSTRAINT "session_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content"."authored_item" ADD CONSTRAINT "authored_item_lesson_version_id_lesson_version_id_fk" FOREIGN KEY ("lesson_version_id") REFERENCES "content"."lesson_version"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content"."authored_item" ADD CONSTRAINT "authored_item_competency_id_competency_id_fk" FOREIGN KEY ("competency_id") REFERENCES "content"."competency"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content"."item_template" ADD CONSTRAINT "item_template_competency_id_competency_id_fk" FOREIGN KEY ("competency_id") REFERENCES "content"."competency"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content"."lesson_slot" ADD CONSTRAINT "lesson_slot_lesson_version_id_lesson_version_id_fk" FOREIGN KEY ("lesson_version_id") REFERENCES "content"."lesson_version"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content"."lesson_slot" ADD CONSTRAINT "lesson_slot_competency_id_competency_id_fk" FOREIGN KEY ("competency_id") REFERENCES "content"."competency"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content"."lesson_slot" ADD CONSTRAINT "lesson_slot_authored_item_id_authored_item_id_fk" FOREIGN KEY ("authored_item_id") REFERENCES "content"."authored_item"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content"."lesson_version" ADD CONSTRAINT "lesson_version_path_id_path_id_fk" FOREIGN KEY ("path_id") REFERENCES "content"."path"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content"."mission" ADD CONSTRAINT "mission_path_id_path_id_fk" FOREIGN KEY ("path_id") REFERENCES "content"."path"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content"."mission_version" ADD CONSTRAINT "mission_version_mission_id_mission_id_fk" FOREIGN KEY ("mission_id") REFERENCES "content"."mission"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content"."mission_version" ADD CONSTRAINT "mission_version_lesson_version_id_lesson_version_id_fk" FOREIGN KEY ("lesson_version_id") REFERENCES "content"."lesson_version"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content"."review" ADD CONSTRAINT "review_lesson_version_id_lesson_version_id_fk" FOREIGN KEY ("lesson_version_id") REFERENCES "content"."lesson_version"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "learning"."answer" ADD CONSTRAINT "answer_attempt_id_attempt_id_fk" FOREIGN KEY ("attempt_id") REFERENCES "learning"."attempt"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "learning"."circle_attendance" ADD CONSTRAINT "circle_attendance_cohort_id_cohort_id_fk" FOREIGN KEY ("cohort_id") REFERENCES "learning"."cohort"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "learning"."cohort_member" ADD CONSTRAINT "cohort_member_cohort_id_cohort_id_fk" FOREIGN KEY ("cohort_id") REFERENCES "learning"."cohort"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "economy"."ledger_entry" ADD CONSTRAINT "ledger_entry_reward_grant_fk" FOREIGN KEY ("reward_grant_id") REFERENCES "economy"."reward_grant"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "economy"."ledger_entry" ADD CONSTRAINT "ledger_entry_reverses_entry_fk" FOREIGN KEY ("reverses_entry_id") REFERENCES "economy"."ledger_entry"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "economy"."reward_grant" ADD CONSTRAINT "reward_grant_rule_fk" FOREIGN KEY ("rule_code","rule_version") REFERENCES "economy"."reward_rule"("code","version") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "account_user_id_idx" ON "identity"."account" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "consent_user_id_idx" ON "identity"."consent" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "session_user_id_idx" ON "identity"."session" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "verification_identifier_idx" ON "identity"."verification" USING btree ("identifier");--> statement-breakpoint
CREATE INDEX "authored_item_lesson_version_id_idx" ON "content"."authored_item" USING btree ("lesson_version_id");--> statement-breakpoint
CREATE INDEX "review_lesson_version_id_idx" ON "content"."review" USING btree ("lesson_version_id");--> statement-breakpoint
CREATE INDEX "attempt_user_id_idx" ON "learning"."attempt" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "circle_attendance_cohort_id_idx" ON "learning"."circle_attendance" USING btree ("cohort_id");--> statement-breakpoint
CREATE INDEX "cohort_facilitator_user_id_idx" ON "learning"."cohort" USING btree ("facilitator_user_id");--> statement-breakpoint
CREATE INDEX "learning_event_user_id_idx" ON "learning"."learning_event" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "mission_log_user_id_idx" ON "learning"."mission_log" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "ledger_entry_user_id_idx" ON "economy"."ledger_entry" USING btree ("user_id");
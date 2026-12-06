-- Hand-written (drizzle-kit generate --custom). Foreign keys that cross schemas, which a domain's schema.ts
-- cannot declare without importing another domain's tables, and the initial reward rules.
-- See docs/adr/persistencia.md. Applied migrations are immutable: change this only with a new migration.

-- Every user_id points to identity.user. Deleting the user (privacy role only, RN-74) deletes the person's rows.
ALTER TABLE "learning"."attempt" ADD CONSTRAINT "attempt_user_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "learning"."competency_state" ADD CONSTRAINT "competency_state_user_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "learning"."mission_log" ADD CONSTRAINT "mission_log_user_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "learning"."learning_event" ADD CONSTRAINT "learning_event_user_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "learning"."graduation" ADD CONSTRAINT "graduation_user_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "learning"."cohort_member" ADD CONSTRAINT "cohort_member_user_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE CASCADE;--> statement-breakpoint
-- RN-78: deleting a Facilitator deletes the cohort; cohort_member and circle_attendance (same schema) and
-- insights.cohort_weekly_snapshot (below) follow it.
ALTER TABLE "learning"."cohort" ADD CONSTRAINT "cohort_facilitator_user_fk" FOREIGN KEY ("facilitator_user_id") REFERENCES "identity"."user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "economy"."reward_grant" ADD CONSTRAINT "reward_grant_user_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "economy"."ledger_entry" ADD CONSTRAINT "ledger_entry_user_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "economy"."xp_balance" ADD CONSTRAINT "xp_balance_user_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "economy"."daily_xp" ADD CONSTRAINT "daily_xp_user_fk" FOREIGN KEY ("user_id") REFERENCES "identity"."user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "insights"."cohort_weekly_snapshot" ADD CONSTRAINT "cohort_weekly_snapshot_cohort_fk" FOREIGN KEY ("cohort_id") REFERENCES "learning"."cohort"("id") ON DELETE CASCADE;--> statement-breakpoint

-- Learning facts point to imported content, which is never deleted.
ALTER TABLE "learning"."attempt" ADD CONSTRAINT "attempt_lesson_version_fk" FOREIGN KEY ("lesson_version_id") REFERENCES "content"."lesson_version"("id");--> statement-breakpoint
ALTER TABLE "learning"."answer" ADD CONSTRAINT "answer_competency_fk" FOREIGN KEY ("competency_id") REFERENCES "content"."competency"("id");--> statement-breakpoint
ALTER TABLE "learning"."competency_state" ADD CONSTRAINT "competency_state_competency_fk" FOREIGN KEY ("competency_id") REFERENCES "content"."competency"("id");--> statement-breakpoint
ALTER TABLE "learning"."mission_log" ADD CONSTRAINT "mission_log_mission_fk" FOREIGN KEY ("mission_id") REFERENCES "content"."mission"("id");--> statement-breakpoint
ALTER TABLE "learning"."graduation" ADD CONSTRAINT "graduation_path_fk" FOREIGN KEY ("path_id") REFERENCES "content"."path"("id");--> statement-breakpoint

-- Initial reward rules (RN-02, RN-03): fixed values in versioned rows, never a constant in code (RN-06).
INSERT INTO "economy"."reward_rule" ("code", "version", "xp", "period", "allowed_regimes", "allowed_activity_kinds", "active") VALUES
  ('lesson_completed', 1, 10, 'once', ARRAY['techne', 'ethos'], ARRAY['knowledge'], true),
  ('review_done', 1, 10, 'daily', ARRAY['techne', 'ethos'], ARRAY['knowledge'], true);

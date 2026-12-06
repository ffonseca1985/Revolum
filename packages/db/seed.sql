-- Deterministic development seed (E2): synthetic data only, fixed ids and dates. Also the only data of the
-- Neon `preview-base` branch (RF-37). Idempotent: running it twice changes nothing.
-- Never run against production (src/seed.ts refuses). Real content arrives through the content import (E4).

BEGIN;

-- identity: a Facilitator and two learners. E-mails use the reserved .invalid domain.
INSERT INTO identity."user" (id, name, email, email_verified, created_at, updated_at) VALUES
  ('01930000-0000-7000-8000-000000000001', 'Facilitadora Exemplo', 'facilitadora@example.invalid', true, '2026-11-02T12:00:00Z', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000002', 'Aprendiz Um', 'aprendiz1@example.invalid', true, '2026-11-02T12:00:00Z', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000003', 'Aprendiz Dois', NULL, false, '2026-11-02T12:00:00Z', '2026-11-02T12:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO identity.profile (user_id, adult_declared_at, weekly_goal, rest_weekday, local_started_at, created_at) VALUES
  ('01930000-0000-7000-8000-000000000001', '2026-11-02T12:00:00Z', 3, 0, '2026-11-02T12:00:00Z', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000002', '2026-11-01T09:00:00Z', 5, 6, '2026-11-01T09:00:00Z', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000003', '2026-11-02T12:00:00Z', 3, NULL, NULL, '2026-11-02T12:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO identity.role_assignment (user_id, role, created_at) VALUES
  ('01930000-0000-7000-8000-000000000001', 'facilitator', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000001', 'learner', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000002', 'learner', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000003', 'learner', '2026-11-02T12:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO identity.consent (id, user_id, purpose, text_version, granted_at) VALUES
  ('01930000-0000-7000-8000-000000000101', '01930000-0000-7000-8000-000000000001', 'termos_uso', '2026-11-29', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000102', '01930000-0000-7000-8000-000000000001', 'politica_privacidade', '2026-11-29', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000103', '01930000-0000-7000-8000-000000000002', 'termos_uso', '2026-11-29', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000104', '01930000-0000-7000-8000-000000000002', 'politica_privacidade', '2026-11-29', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000105', '01930000-0000-7000-8000-000000000002', 'participacao_turma', '2026-11-29', '2026-11-03T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000106', '01930000-0000-7000-8000-000000000003', 'termos_uso', '2026-11-29', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000107', '01930000-0000-7000-8000-000000000003', 'politica_privacidade', '2026-11-29', '2026-11-02T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000108', '01930000-0000-7000-8000-000000000003', 'participacao_turma', '2026-11-29', '2026-11-03T12:00:00Z')
ON CONFLICT DO NOTHING;

-- content: one path, a lesson Day and a rest Day. Hashes and pack URLs are placeholders.
INSERT INTO content.path (id, code, title, created_at) VALUES
  ('01930000-0000-7000-8000-000000000201', 'renovar-a-mente', 'Renovar a mente', '2026-11-01T00:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO content.competency (id, code, axis, label_pt, reviewable, created_at) VALUES
  ('01930000-0000-7000-8000-000000000211', 'troco_completar', 'M', 'Troco', true, '2026-11-01T00:00:00Z'),
  ('01930000-0000-7000-8000-000000000212', 'porcentagem_ancora', 'M', 'Desconto de 10%', true, '2026-11-01T00:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO content.item_template (id, code, version, competency_id, level, generator_key, code_hash, created_at) VALUES
  ('01930000-0000-7000-8000-000000000221', 'troco_completar', 1, '01930000-0000-7000-8000-000000000211', 'N0', 'troco_completar', 'seed-hash-troco-1', '2026-11-01T00:00:00Z'),
  ('01930000-0000-7000-8000-000000000222', 'porcentagem_ancora', 1, '01930000-0000-7000-8000-000000000212', 'N1', 'porcentagem_ancora', 'seed-hash-desconto-1', '2026-11-01T00:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO content.lesson_version (id, path_id, day_number, kind, content_hash, regime, confessional, axes, competency_ids, knowledge_item_count, short_slots, pack_url, imported_at) VALUES
  ('01930000-0000-7000-8000-000000000231', '01930000-0000-7000-8000-000000000201', 1, 'lesson', 'seed-day-1', 'techne', false, ARRAY['M'],
   ARRAY['01930000-0000-7000-8000-000000000211', '01930000-0000-7000-8000-000000000212']::uuid[], 3, ARRAY[1, 2]::smallint[], '/packs/seed-day-1.json', '2026-11-01T00:00:00Z'),
  ('01930000-0000-7000-8000-000000000235', '01930000-0000-7000-8000-000000000201', 5, 'rest', 'seed-day-5', NULL, false, ARRAY[]::text[],
   ARRAY[]::uuid[], 0, ARRAY[]::smallint[], '/packs/seed-day-5.json', '2026-11-01T00:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO content.lesson_slot (lesson_version_id, slot, item_type, activity_kind, competency_id, source, template_code, template_version, assessment_role) VALUES
  ('01930000-0000-7000-8000-000000000231', 1, 'numeric', 'knowledge', '01930000-0000-7000-8000-000000000211', 'template', 'troco_completar', 1, 'pre'),
  ('01930000-0000-7000-8000-000000000231', 2, 'numeric', 'knowledge', '01930000-0000-7000-8000-000000000211', 'template', 'troco_completar', 1, 'none'),
  ('01930000-0000-7000-8000-000000000231', 3, 'choice', 'knowledge', '01930000-0000-7000-8000-000000000212', 'template', 'porcentagem_ancora', 1, 'none')
ON CONFLICT DO NOTHING;

INSERT INTO content.mission (id, code, path_id, day_number, created_at) VALUES
  ('01930000-0000-7000-8000-000000000241', 'd01.troco', '01930000-0000-7000-8000-000000000201', 1, '2026-11-01T00:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO content.mission_version (id, mission_id, lesson_version_id, religious_component, requires_contact, created_at) VALUES
  ('01930000-0000-7000-8000-000000000242', '01930000-0000-7000-8000-000000000241', '01930000-0000-7000-8000-000000000231', 'none', false, '2026-11-01T00:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO content.review (id, lesson_version_id, domain, reviewer_name, reviewer_registry, reviewed_at, block_hash, approval_ref, created_at) VALUES
  ('01930000-0000-7000-8000-000000000251', '01930000-0000-7000-8000-000000000231', 'math_education', 'Revisora Exemplo', NULL, '2026-11-01T00:00:00Z', 'seed-block-1', 'seed', '2026-11-01T00:00:00Z'),
  ('01930000-0000-7000-8000-000000000252', '01930000-0000-7000-8000-000000000231', 'plain_language', 'Revisor Exemplo', NULL, '2026-11-01T00:00:00Z', 'seed-block-1', 'seed', '2026-11-01T00:00:00Z')
ON CONFLICT DO NOTHING;

-- learning: a cohort with two members, one circle, and Day 1 done by the first learner.
INSERT INTO learning.cohort (id, code, name, city, facilitator_user_id, current_week, created_at) VALUES
  ('01930000-0000-7000-8000-000000000301', 'SEED23', 'Turma Exemplo', 'Cidade Exemplo', '01930000-0000-7000-8000-000000000001', 1, '2026-11-02T12:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO learning.cohort_member (cohort_id, user_id, joined_at) VALUES
  ('01930000-0000-7000-8000-000000000301', '01930000-0000-7000-8000-000000000002', '2026-11-03T12:00:00Z'),
  ('01930000-0000-7000-8000-000000000301', '01930000-0000-7000-8000-000000000003', '2026-11-03T12:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO learning.circle_attendance (id, cohort_id, met_on, present_count, created_at) VALUES
  ('01930000-0000-7000-8000-000000000311', '01930000-0000-7000-8000-000000000301', '2026-11-07', 2, '2026-11-07T20:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO learning.attempt (id, user_id, lesson_version_id, kind, variant, started_at, completed_at, origin, created_at) VALUES
  ('01930000-0000-7000-8000-000000000321', '01930000-0000-7000-8000-000000000002', '01930000-0000-7000-8000-000000000231', 'lesson', 'full',
   '2026-11-03T22:00:00Z', '2026-11-03T22:06:00Z', 'online', '2026-11-03T22:06:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO learning.answer (attempt_id, slot, purpose, competency_id, item_ref, seed, response_raw, response_normalized, dont_know, is_correct, error_code, assessment_role) VALUES
  ('01930000-0000-7000-8000-000000000321', 1, 'core', '01930000-0000-7000-8000-000000000211', 'troco_completar@1', 4294967295, 'R$ 2,50', '2.50', false, true, NULL, 'pre'),
  ('01930000-0000-7000-8000-000000000321', 2, 'core', '01930000-0000-7000-8000-000000000211', 'troco_completar@1', 2147483648, '3', '3', false, false, 'subtraiu_em_vez_de_somar', 'none'),
  ('01930000-0000-7000-8000-000000000321', 3, 'core', '01930000-0000-7000-8000-000000000212', 'porcentagem_ancora@1', 12345, '', NULL, true, false, NULL, 'none')
ON CONFLICT DO NOTHING;

INSERT INTO learning.competency_state (user_id, competency_id, correct_days, mastered_at, interval_step, next_review_on) VALUES
  ('01930000-0000-7000-8000-000000000002', '01930000-0000-7000-8000-000000000211', ARRAY['2026-11-03']::date[], NULL, 0, '2026-11-04'),
  ('01930000-0000-7000-8000-000000000002', '01930000-0000-7000-8000-000000000212', ARRAY[]::date[], NULL, 0, '2026-11-04')
ON CONFLICT DO NOTHING;

INSERT INTO learning.mission_log (id, user_id, mission_id, status, occurred_at, created_at) VALUES
  ('01930000-0000-7000-8000-000000000331', '01930000-0000-7000-8000-000000000002', '01930000-0000-7000-8000-000000000241', 'tentei', '2026-11-04T18:00:00Z', '2026-11-04T18:00:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO learning.learning_event (id, user_id, type, subject_id, regime, activity_kind, confessional, origin, occurred_on, processed_at, created_at) VALUES
  ('01930000-0000-7000-8000-000000000341', '01930000-0000-7000-8000-000000000002', 'lesson_completed', 'renovar-a-mente:1', 'techne', 'knowledge', false, 'lesson', '2026-11-03', '2026-11-03T22:06:00Z', '2026-11-03T22:06:00Z'),
  ('01930000-0000-7000-8000-000000000342', '01930000-0000-7000-8000-000000000002', 'mission_status', 'd01.troco', NULL, NULL, false, 'mission', '2026-11-04', '2026-11-04T18:00:00Z', '2026-11-04T18:00:00Z')
ON CONFLICT DO NOTHING;

-- economy: the 10 XP of Day 1, through the ledger.
INSERT INTO economy.reward_grant (id, user_id, rule_code, rule_version, subject_id, period_key, source_event_id, capped, created_at) VALUES
  ('01930000-0000-7000-8000-000000000401', '01930000-0000-7000-8000-000000000002', 'lesson_completed', 1, 'renovar-a-mente:1', 'once', '01930000-0000-7000-8000-000000000341', false, '2026-11-03T22:06:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO economy.ledger_entry (id, user_id, amount, kind, reward_grant_id, reverses_entry_id, created_at) VALUES
  ('01930000-0000-7000-8000-000000000411', '01930000-0000-7000-8000-000000000002', 10, 'reward', '01930000-0000-7000-8000-000000000401', NULL, '2026-11-03T22:06:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO economy.daily_xp (user_id, day, amount) VALUES
  ('01930000-0000-7000-8000-000000000002', '2026-11-03', 10)
ON CONFLICT DO NOTHING;

INSERT INTO economy.xp_balance (user_id, amount, updated_at) VALUES
  ('01930000-0000-7000-8000-000000000002', 10, '2026-11-03T22:06:00Z')
ON CONFLICT DO NOTHING;

-- insights: anonymous counts only.
INSERT INTO insights.app_event (id, type, day, payload, created_at) VALUES
  ('01930000-0000-7000-8000-000000000501', 'sync_batch', '2026-11-03', '{"attempts": 1, "missions": 0}', '2026-11-03T22:06:00Z')
ON CONFLICT DO NOTHING;

INSERT INTO insights.care_counter (day, count) VALUES
  ('2026-11-03', 1)
ON CONFLICT DO NOTHING;

COMMIT;

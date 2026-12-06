-- Database roles and privileges, by schema (docs/adr/persistencia.md).
-- Idempotent: the migration runner applies it after every migration, so new tables get their grants.
-- Both roles are NOLOGIN groups. A deployment grants them to its login users (GRANT evolum_app TO <login>);
-- passwords never live in this repository. Tests reach them with SET LOCAL ROLE.

DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'evolum_app') THEN
    CREATE ROLE evolum_app NOLOGIN;
  END IF;
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'evolum_privacy') THEN
    CREATE ROLE evolum_privacy NOLOGIN;
  END IF;
END
$$;

-- Start from nothing on every run, so a privilege removed here is removed from the database too.
REVOKE ALL ON ALL TABLES IN SCHEMA identity, content, learning, economy, insights FROM evolum_app, evolum_privacy;
REVOKE ALL ON SCHEMA identity, content, learning, economy, insights FROM evolum_app, evolum_privacy;
GRANT USAGE ON SCHEMA identity, content, learning, economy, insights TO evolum_app, evolum_privacy;

-- evolum_app: what the application runs as.
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA identity, learning, economy, insights TO evolum_app;
-- Content is immutable after import (§7.1, RN-34a).
GRANT SELECT, INSERT ON ALL TABLES IN SCHEMA content TO evolum_app;
-- Append-only (I16, RN-09): XP is corrected by a reversal entry, never by UPDATE or DELETE.
REVOKE UPDATE, DELETE ON economy.ledger_entry FROM evolum_app;
-- Append-only consent (§7.1).
REVOKE UPDATE, DELETE ON identity.consent FROM evolum_app;
-- Only account deletion removes a person. Without this, ON DELETE CASCADE from identity.user (which runs with
-- the table owner's rights) would let the app role delete ledger entries indirectly.
REVOKE DELETE ON identity."user" FROM evolum_app;
-- A grant that has a ledger entry is never removed by the app.
REVOKE DELETE ON economy.reward_grant FROM evolum_app;

-- evolum_privacy: only the account deletion use case (RN-74, RN-78). It reads to find the rows and deletes them;
-- on deleting a Facilitator it also revokes the members' cohort consent in the same transaction.
GRANT SELECT, DELETE ON ALL TABLES IN SCHEMA identity, learning, economy, insights TO evolum_privacy;
GRANT UPDATE (revoked_at) ON identity.consent TO evolum_privacy;

/**
 * The five PostgreSQL schemas, one per domain package, all in the same database. Each package declares its
 * `pgSchema` and tables in `packages/<domain>/src/infra/schema.ts`; @evolum/db holds no tables.
 */
export const DOMAIN_SCHEMAS = ["identity", "content", "learning", "economy", "insights"] as const;

export type DomainSchema = (typeof DOMAIN_SCHEMAS)[number];

/** Schema files drizzle-kit aggregates into the single migration chain, relative to packages/db. */
export const SCHEMA_FILES = DOMAIN_SCHEMAS.map((name) => `../${name}/src/infra/schema.ts`);

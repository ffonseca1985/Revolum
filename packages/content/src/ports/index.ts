/**
 * Repository and service interfaces of @evolum/content. Plain TypeScript types: never types inferred from Drizzle.
 * Tables arrive in E2; each repository becomes a member here.
 */
export type ContentRepositories = Readonly<Record<never, never>>;

export type { ContentImportStore } from "./import-store.ts";

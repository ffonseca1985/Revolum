import type { Database } from "@evolum/db";
import type { InsightsRepositories } from "../ports/index.ts";

/** Builds this domain's repositories on a database handle (pooled or transaction). Never opens a connection. */
export function createInsightsRepositories(_db: Database): InsightsRepositories {
  return {};
}

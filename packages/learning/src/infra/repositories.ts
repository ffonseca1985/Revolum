import type { Database } from "@evolum/db";
import type { LearningRepositories } from "../ports/index.ts";

/** Builds this domain's repositories on a database handle (pooled or transaction). Never opens a connection. */
export function createLearningRepositories(_db: Database): LearningRepositories {
  return {};
}

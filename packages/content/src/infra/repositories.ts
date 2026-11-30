import type { Database } from "@evolum/db";
import type { ContentRepositories } from "../ports/index.ts";

/** Builds this domain's repositories on a database handle (pooled or transaction). Never opens a connection. */
export function createContentRepositories(_db: Database): ContentRepositories {
  return {};
}

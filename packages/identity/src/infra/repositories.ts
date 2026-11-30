import type { Database } from "@evolum/db";
import type { IdentityRepositories } from "../ports/index.ts";

/** Builds this domain's repositories on a database handle (pooled or transaction). Never opens a connection. */
export function createIdentityRepositories(_db: Database): IdentityRepositories {
  return {};
}

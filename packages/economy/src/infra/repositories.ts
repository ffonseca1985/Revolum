import type { Database } from "@evolum/db";
import type { EconomyRepositories } from "../ports/index.ts";

/** Builds this domain's repositories on a database handle (pooled or transaction). Never opens a connection. */
export function createEconomyRepositories(_db: Database): EconomyRepositories {
  return {};
}

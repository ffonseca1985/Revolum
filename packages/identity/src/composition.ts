/**
 * Composition root of @evolum/identity: wires infra adapters into use cases. Apps and other domains call this,
 * passing the database handle; a cross-domain transaction calls createIdentityRepositories on its handle.
 */
export { createIdentityRepositories } from "./infra/repositories.ts";

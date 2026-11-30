/**
 * Composition root of @evolum/content: wires infra adapters into use cases. Apps and other domains call this,
 * passing the database handle; a cross-domain transaction calls createContentRepositories on its handle.
 */
export { createContentRepositories } from "./infra/repositories.ts";

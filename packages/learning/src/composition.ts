/**
 * Composition root of @evolum/learning: wires infra adapters into use cases. Apps and other domains call this,
 * passing the database handle; a cross-domain transaction calls createLearningRepositories on its handle.
 */
export { createLearningRepositories } from "./infra/repositories.ts";

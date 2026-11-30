/**
 * Composition root of @evolum/insights: wires infra adapters into use cases. Apps and other domains call this,
 * passing the database handle; a cross-domain transaction calls createInsightsRepositories on its handle.
 */
export { createInsightsRepositories } from "./infra/repositories.ts";

/**
 * Composition root of @evolum/economy: wires infra adapters into use cases. Apps and other domains call this,
 * passing the database handle; a cross-domain transaction calls createEconomyRepositories on its handle.
 */
export { createEconomyRepositories } from "./infra/repositories.ts";

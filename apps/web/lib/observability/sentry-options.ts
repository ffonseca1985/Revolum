import { scrubBreadcrumb, scrubEvent } from "./scrub";

/**
 * Default integrations the client must not run (§8.9): UI and navigation breadcrumbs come from
 * "Breadcrumbs" (replaced by a network-only one) and console breadcrumbs from "Console"; "BrowserTracing"
 * records page loads and routes; "BrowserSession" sends a session ping on every page load (release
 * health is not needed); session replay is forbidden outright.
 */
const DROPPED_CLIENT_INTEGRATIONS = new Set(["Breadcrumbs", "Console", "BrowserSession", "BrowserTracing", "Replay", "ReplayCanvas", "Feedback"]);

export function keepAllowedIntegrations<T extends { name: string }>(defaults: T[]): T[] {
  return defaults.filter((integration) => !DROPPED_CLIENT_INTEGRATIONS.has(integration.name));
}

/** Options shared by client and server. The SDK only starts when a DSN exists. */
export function baseOptions(dsn: string) {
  return {
    dsn,
    sendDefaultPii: false,
    tracesSampleRate: 0,
    maxBreadcrumbs: 20,
    beforeSend: scrubEvent,
    beforeBreadcrumb: scrubBreadcrumb,
  };
}

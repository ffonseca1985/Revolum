import { breadcrumbsIntegration, init } from "@sentry/nextjs";
import { baseOptions, keepAllowedIntegrations } from "./sentry-options";

/**
 * Client Sentry (§8.9). Loaded by `instrumentation-client.ts` only when a DSN exists, so a build without
 * DSN ships no Sentry code to the device. No user, no replay, no click, keyboard, console or navigation
 * breadcrumbs; network breadcrumbs without query string or body.
 */
export function startClientSentry(dsn: string): void {
  init({
    ...baseOptions(dsn),
    integrations: (defaults) => [
      ...keepAllowedIntegrations(defaults),
      breadcrumbsIntegration({ dom: false, history: false, sentry: false, fetch: true, xhr: true }),
    ],
  });
}

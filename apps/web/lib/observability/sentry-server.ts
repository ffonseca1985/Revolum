import "server-only";
import { init } from "@sentry/nextjs";
import { baseOptions } from "./sentry-options";

/**
 * Server Sentry (§8.9 item 5). `scrubEvent` removes request bodies (including `/api/sync`), cookies and
 * every header, so authentication headers never leave. Started by `instrumentation.ts` only with a DSN.
 */
export function startServerSentry(dsn: string): void {
  init(baseOptions(dsn));
}

import type { Breadcrumb, ErrorEvent } from "@sentry/nextjs";

/**
 * Scrubbing shared by the client and the server Sentry setup (§8.9, RNF-10, I11).
 * Pure functions: no SDK state, testable without a DSN.
 */

/** Drops the query string and the fragment of a URL (§8.9 item 4). Relative URLs stay relative. */
export function stripUrl(url: string): string {
  const cut = url.search(/[?#]/);
  return cut === -1 ? url : url.slice(0, cut);
}

/** Only network breadcrumbs survive (§8.9 item 1), reduced to method, URL without query, and status. */
const KEPT_BREADCRUMB_CATEGORIES = new Set(["fetch", "xhr"]);

export function scrubBreadcrumb(breadcrumb: Breadcrumb): Breadcrumb | null {
  if (!breadcrumb.category || !KEPT_BREADCRUMB_CATEGORIES.has(breadcrumb.category)) return null;
  const data = breadcrumb.data ?? {};
  const kept: Breadcrumb = { category: breadcrumb.category, type: "http", data: {} };
  if (breadcrumb.timestamp !== undefined) kept.timestamp = breadcrumb.timestamp;
  if (breadcrumb.level !== undefined) kept.level = breadcrumb.level;
  if (typeof data.method === "string") kept.data!.method = data.method;
  if (typeof data.url === "string") kept.data!.url = stripUrl(data.url);
  if (typeof data.status_code === "number") kept.data!.status_code = data.status_code;
  return kept;
}

/**
 * Removes from an event everything that could carry interface text, personal data or the screen the
 * person is on: user, request body, cookies, headers, query strings, extra data, custom contexts and
 * every breadcrumb except network ones (§8.9 items 2, 4 and 5). Keeps the error type, message and stack.
 */
export function scrubEvent(event: ErrorEvent): ErrorEvent {
  delete event.user;
  delete event.extra;
  delete event.message;
  delete event.logentry;
  if (event.request) {
    const url = event.request.url;
    event.request = url ? { url: stripUrl(url) } : {};
  }
  if (event.contexts) {
    const { os, browser, runtime, device, trace } = event.contexts;
    event.contexts = { ...(os && { os }), ...(browser && { browser }), ...(runtime && { runtime }), ...(device && { device }), ...(trace && { trace }) };
  }
  if (event.tags) {
    for (const [key, value] of Object.entries(event.tags)) {
      if (typeof value === "string" && /^https?:|^\//.test(value)) event.tags[key] = stripUrl(value);
    }
  }
  if (event.transaction) event.transaction = stripUrl(event.transaction);
  for (const exception of event.exception?.values ?? []) {
    for (const frame of exception.stacktrace?.frames ?? []) {
      if (frame.filename) frame.filename = stripUrl(frame.filename);
      if (frame.abs_path) frame.abs_path = stripUrl(frame.abs_path);
      delete frame.vars;
    }
  }
  if (event.breadcrumbs) {
    event.breadcrumbs = event.breadcrumbs.map(scrubBreadcrumb).filter((breadcrumb): breadcrumb is Breadcrumb => breadcrumb !== null);
  }
  return event;
}

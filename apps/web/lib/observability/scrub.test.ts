import type { ErrorEvent } from "@sentry/nextjs";
import { describe, expect, it } from "vitest";
import { scrubBreadcrumb, scrubEvent, stripUrl } from "./scrub";
import { baseOptions, keepAllowedIntegrations } from "./sentry-options";

const CHECK_IN_TEXTS = ["Bem", "Mais ou menos", "Mal", "Estou pensando em me machucar ou não quero mais viver"];

/** An event as the SDK could build it if a check-in tap leaked into breadcrumbs, request or extras. */
function leakyEvent(): ErrorEvent {
  return {
    type: undefined,
    message: "Estou pensando em me machucar ou não quero mais viver",
    user: { id: "u1", email: "pessoa@example.com", ip_address: "203.0.113.9" },
    extra: { choice: "Mal" },
    tags: { url: "https://evolum.test/me?section=violencia#ajuda" },
    contexts: { browser: { name: "Chrome" }, screen: { label: "Mais ou menos" } },
    request: {
      url: "https://evolum.test/me?section=violencia#ajuda",
      query_string: "section=violencia",
      cookies: { session: "secret" },
      headers: { cookie: "session=secret", authorization: "Bearer secret", referer: "https://evolum.test/day/16?x=ajuda" },
      data: '{"choice":"Bem"}',
    },
    exception: {
      values: [
        {
          type: "Error",
          value: "forced",
          stacktrace: { frames: [{ filename: "https://evolum.test/_next/static/app.js?v=ajuda", abs_path: "https://evolum.test/a.js#ajuda", vars: { label: "Mal" } }] },
        },
      ],
    },
    breadcrumbs: [
      { category: "ui.click", message: "button: Estou pensando em me machucar ou não quero mais viver" },
      { category: "navigation", data: { from: "/me", to: "/me?ajuda=1" } },
      { category: "console", message: "Mais ou menos" },
      { category: "fetch", data: { method: "GET", url: "/packs/abc.json?ajuda=1", status_code: 200, body: "Bem" } },
    ],
  };
}

describe("Sentry scrubbing (§8.9, RF-24 CA3)", () => {
  it("strips query string and fragment", () => {
    expect(stripUrl("https://evolum.test/day/3?a=1#b")).toBe("https://evolum.test/day/3");
    expect(stripUrl("/packs/x.json#y")).toBe("/packs/x.json");
    expect(stripUrl("/today")).toBe("/today");
  });

  it("leaves no check-in text, no user, no body, no header and no 'ajuda' in an event", () => {
    const serialized = JSON.stringify(scrubEvent(leakyEvent()));
    for (const text of CHECK_IN_TEXTS) expect(serialized).not.toContain(`"${text}`);
    expect(serialized).not.toMatch(/machucar|ajuda|violencia|secret|pessoa@|203\.0\.113/);
    expect(serialized).not.toContain('"user"');
    expect(serialized).toContain('"forced"');
  });

  it("keeps only network breadcrumbs, without query or body", () => {
    const event = scrubEvent(leakyEvent());
    expect(event.breadcrumbs).toEqual([{ category: "fetch", type: "http", data: { method: "GET", url: "/packs/abc.json", status_code: 200 } }]);
    expect(scrubBreadcrumb({ category: "ui.input", message: "Mal" })).toBeNull();
  });

  it("drops UI, console and navigation breadcrumbs, tracing, replay and feedback integrations on the client", () => {
    const names = ["InboundFilters", "Breadcrumbs", "BrowserTracing", "Replay", "ReplayCanvas", "Feedback", "Console", "BrowserSession", "GlobalHandlers", "LinkedErrors", "Dedupe"];
    const kept = keepAllowedIntegrations(names.map((name) => ({ name }))).map((integration) => integration.name);
    expect(kept).toEqual(["InboundFilters", "GlobalHandlers", "LinkedErrors", "Dedupe"]);
  });

  it("never sends default PII nor traces", () => {
    const options = baseOptions("https://key@sentry.example/1");
    expect(options.sendDefaultPii).toBe(false);
    expect(options.tracesSampleRate).toBe(0);
    expect(Object.keys(options).join(",")).not.toMatch(/replay/i);
  });
});

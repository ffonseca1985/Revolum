import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { describe, expect, it } from "vitest";
import { config } from "../proxy";

const runsOn = (path: string) => unstable_doesMiddlewareMatch({ config, url: `https://evolum.test${path}` });

describe("proxy matcher (§8.6 item 7, N1)", () => {
  it.each([
    "/today",
    "/learn",
    "/tree",
    "/me",
    "/day/1",
    "/day/16",
    "/day/21",
    "/today?_rsc=abc",
    "/packs/0f3a.json",
    "/packs/manifest.json",
    "/audio/0f3a/1.mp3",
    "/_next/static/chunks/app.js",
    "/serwist/sw.js",
  ])("does not run on %s", (path) => {
    expect(runsOn(path)).toBe(false);
  });

  it.each(["/", "/offline", "/api/sync", "/api/me", "/facilitador", "/meetings", "/days", "/learning", "/trees"])(
    "still runs on %s",
    (path) => {
      expect(runsOn(path)).toBe(true);
    },
  );
});

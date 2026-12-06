import { NextResponse } from "next/server";

/**
 * Proxy (the Next 16 name of `middleware.ts`). §8.6 item 7 (N1): it never runs for the learner area
 * `(learn)` (/today, /learn, /tree, /me, /day/*), for `/packs/*` or for `/audio/*`, so a request there
 * leaves no trace in server code. Static assets and the service worker are excluded as well.
 *
 * It does nothing yet. TODO(E7): session handling for the routes that need it (`/api/*`, `/facilitador`).
 * Tested by `lib/proxy-matcher.test.ts`.
 */
export function proxy() {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!today(?:/|$)|learn(?:/|$)|tree(?:/|$)|me(?:/|$)|day(?:/|$)|packs/|audio/|_next/static/|_next/image|serwist/|icons/|favicon\\.ico$|manifest\\.webmanifest$).*)",
  ],
};

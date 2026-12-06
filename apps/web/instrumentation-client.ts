// Client observability (§8.9). Off without NEXT_PUBLIC_SENTRY_DSN: the SDK is then never downloaded.
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

if (dsn) {
  void import("./lib/observability/sentry-client").then(({ startClientSentry }) => startClientSentry(dsn));
}

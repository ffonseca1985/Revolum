import "server-only";
import type { Instrumentation } from "next";

// Server observability (§8.9). Off without NEXT_PUBLIC_SENTRY_DSN (one DSN for client and server).
const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;

export async function register(): Promise<void> {
  if (!dsn) return;
  const { startServerSentry } = await import("./lib/observability/sentry-server");
  startServerSentry(dsn);
}

export const onRequestError: Instrumentation.onRequestError = async (...args) => {
  if (!dsn) return;
  const { captureRequestError } = await import("@sentry/nextjs");
  captureRequestError(...args);
};

"use client";

import { useSyncExternalStore } from "react";

/**
 * O céu acompanha a hora (fundador, 19/12/2026): morning sun low on the left, the sun's arc across the day, a warm
 * evening, and the moon with stars at night. Only the device's clock is read; nothing is stored or sent. The sky is
 * never a message: no "volte de manhã", no "é tarde". In development, `?hora=21` (0–23.99) shows another hour.
 */
export type SkyPhase = "manha" | "dia" | "tarde" | "noite";

export interface SkyTime {
  readonly phase: SkyPhase;
  /** 0 at sunrise or moonrise, 1 at sunset or moonset. */
  readonly arc: number;
}

const DAWN = 6;
const DUSK = 18.5;

/** Phase and arc for an hour of the day, 0–23.99. Pure, so it is easy to test. */
export function skyAt(hour: number): SkyTime {
  const h = ((hour % 24) + 24) % 24;
  if (h >= DAWN && h < DUSK) {
    const arc = (h - DAWN) / (DUSK - DAWN);
    const phase: SkyPhase = h < 8.5 ? "manha" : h < 16.5 ? "dia" : "tarde";
    return { phase, arc };
  }
  const night = 24 - DUSK + DAWN;
  return { phase: "noite", arc: (h >= DUSK ? h - DUSK : h + 24 - DUSK) / night };
}

function hourNow(): number {
  if (process.env.NODE_ENV !== "production" && typeof location !== "undefined") {
    const forced = Number(new URLSearchParams(location.search).get("hora"));
    if (location.search.includes("hora=") && Number.isFinite(forced)) return forced;
  }
  const d = new Date();
  return d.getHours() + d.getMinutes() / 60;
}

/** The hour moves the sky every five minutes, without a running animation (a cheap phone is spared). */
const STEP = 5 * 60 * 1000;
let cached: SkyTime | null = null;
let cachedAt = 0;
let cachedFor = "";
function snapshot(): SkyTime {
  const now = Date.now();
  // A test hour (`?hora=`) holds only on the page that asks for it: moving to another screen reads the clock again.
  const search = typeof location === "undefined" ? "" : location.search;
  if (!cached || now - cachedAt >= STEP || search !== cachedFor) {
    cached = skyAt(hourNow());
    cachedAt = now;
    cachedFor = search;
  }
  return cached;
}
function subscribe(change: () => void) {
  const id = setInterval(change, STEP);
  const onVisible = () => {
    if (document.visibilityState === "visible") {
      cachedAt = 0;
      change();
    }
  };
  document.addEventListener("visibilitychange", onVisible);
  return () => {
    clearInterval(id);
    document.removeEventListener("visibilitychange", onVisible);
  };
}
const SERVER: SkyTime = { phase: "dia", arc: 0.55 };

export function useSkyTime(): SkyTime {
  return useSyncExternalStore(subscribe, snapshot, () => SERVER);
}

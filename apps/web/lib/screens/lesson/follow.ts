"use client";

import { useEffect, useRef } from "react";

const reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A câmera acompanha a conversa (fundador, 13/12/2026: "de acordo com ele falar, vai abaixando a tela até chegar no
 * usuário"). At each given second, the element of that step glides into view. The person takes over at any moment:
 * a wheel, a touch or a key stops the following for good. With reduced motion (and Modo calmo, via the same media rule
 * in the app) nothing scrolls by itself.
 */
export function useFollow(times: readonly number[]) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const key = times.map((t) => t.toFixed(2)).join(",");
  useEffect(() => {
    if (reduced() || typeof window === "undefined") return;
    let stopped = false;
    const stop = () => {
      stopped = true;
    };
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    for (const e of events) window.addEventListener(e, stop, { passive: true, once: true });
    const timers = key.split(",").map((t, i) =>
      setTimeout(() => {
        const el = refs.current[i];
        if (!stopped && el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, Number(t) * 1000),
    );
    return () => {
      timers.forEach(clearTimeout);
      for (const e of events) window.removeEventListener(e, stop);
    };
  }, [key]);
  return (i: number) => (el: HTMLElement | null) => {
    refs.current[i] = el;
  };
}

/** Pace of the Guia's balloons (seconds), kept here so the lesson never imports the lazy Guia code (RNF-01). */
export const GUIDE_START = 0.4;
export const GUIDE_PACE = 1.8;
/** When the Mestre may start speaking, after the Guia's lines of the Day (0.3 s when there are none). */
export const guideLinesTime = (count: number) => (count > 0 ? GUIDE_START + count * GUIDE_PACE + 0.4 : 0.3);

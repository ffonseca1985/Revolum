"use client";

import { useSyncExternalStore } from "react";

/**
 * Ajustes do mapa (fundador, 23/12/2026: "se eu quiser eu abro umas configurações"). The map is minimal by default; the
 * person may ask for every place name, the full cards and bigger text on the map. Display only: nothing here is
 * sensitive, nothing leaves the device (I11), nothing depends on time or use (I46). Kept in localStorage, read with
 * useSyncExternalStore and written to `<html>` as data attributes, so CSS does the work:
 *   data-ev-labels="poucos|todos" · data-ev-cards="compactos|completos" · data-ev-size="pequeno|medio|grande"
 * The help button is never touched by any of them (I10).
 */
export interface Ajustes {
  readonly labels: "poucos" | "todos";
  readonly cards: "compactos" | "completos";
  readonly size: "pequeno" | "medio" | "grande";
  /** Speed when running on the 3D Mapa (fundador, 24/12/2026: "controlar a velocidade quando correr"). */
  readonly run: "devagar" | "normal" | "rapida";
  /** The small round map over the 3D Mapa, when zoomed in. */
  readonly minimap: "mostrar" | "esconder";
}

export const AJUSTES_PADRAO: Ajustes = { labels: "poucos", cards: "compactos", size: "pequeno", run: "normal", minimap: "mostrar" };

const KEY = "evolum.ajustes.v1";
const ALLOWED: { readonly [K in keyof Ajustes]: readonly Ajustes[K][] } = {
  labels: ["poucos", "todos"],
  cards: ["compactos", "completos"],
  size: ["pequeno", "medio", "grande"],
  run: ["devagar", "normal", "rapida"],
  minimap: ["mostrar", "esconder"],
};

function pick<K extends keyof Ajustes>(key: K, value: unknown): Ajustes[K] {
  return (ALLOWED[key] as readonly unknown[]).includes(value) ? (value as Ajustes[K]) : AJUSTES_PADRAO[key];
}

function read(): Ajustes {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return AJUSTES_PADRAO;
    const data = JSON.parse(raw) as Partial<Record<keyof Ajustes, unknown>>;
    return { labels: pick("labels", data.labels), cards: pick("cards", data.cards), size: pick("size", data.size), run: pick("run", data.run), minimap: pick("minimap", data.minimap) };
  } catch {
    return AJUSTES_PADRAO;
  }
}

let current: Ajustes | null = null;
const listeners = new Set<() => void>();

function snapshot(): Ajustes {
  current ??= read();
  return current;
}

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    current = read();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function setAjuste<K extends keyof Ajustes>(key: K, value: Ajustes[K]): void {
  current = { ...snapshot(), [key]: pick(key, value) };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // Private mode or a full disk: the choice still holds for this visit.
  }
  applyAjustes(current);
  emit();
}

/** Writes the choices to `<html>`; called from an effect, never during render. */
export function applyAjustes(ajustes: Ajustes): void {
  const root = document.documentElement;
  root.dataset.evLabels = ajustes.labels;
  root.dataset.evCards = ajustes.cards;
  root.dataset.evSize = ajustes.size;
}

export function useAjustes(): Ajustes {
  return useSyncExternalStore(subscribe, snapshot, () => AJUSTES_PADRAO);
}

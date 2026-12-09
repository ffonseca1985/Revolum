"use client";

import { useCare } from "./care-provider";

/**
 * "Preciso de ajuda agora": same place on every screen, no login, offline (I10, RF-07, RF-23). Never animates (`ev-still`, RNF-18).
 * Pílula "Ajuda" (I10 reescrito na Revisão 3.2.1, decisão DF-5 do fundador): the visible word is "Ajuda"; the accessible
 * name keeps the full sentence, so screen readers and the E2E tests still find "Preciso de ajuda agora".
 */
export function HelpButton() {
  const { openHelp } = useCare();
  return (
    <button type="button" className="site-help ev-still" aria-label="Preciso de ajuda agora" onClick={() => openHelp()}>
      <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 9.5a7.5 7.5 0 0 1-7.5 7.5c-1.1 0-2.1-.2-3-.7L3 17l.7-3.6A7.5 7.5 0 1 1 17.5 9.5Z" />
        <path d="M10 6.5v6m-3-3h6" />
      </svg>
      <span aria-hidden="true">Ajuda</span>
    </button>
  );
}

import type { PathSymbol } from "@evolum/content/domain";
import type { ReactElement } from "react";

/**
 * Catalog of Trilha symbols (RN-138, §9.5), drawn in the A2 direction: a line of light on a 24-unit grid, legible at
 * 24 to 40 px. The ids are the same as PATH_SYMBOLS of @evolum/content (content:check refuses any other id); a test
 * keeps both lists equal. Every symbol is decorative (`aria-hidden`): the Region name is always beside it, and color is
 * never the only cue (RNF-04). No digit, no lock, no fog (I5, I38); no Sefirot geometry and no religious sign (RN-140).
 * The triangle of Pythagoras is three dots on a triangle, nothing more: never a tetraktys nor numerology (RN-121).
 */

const PLAIN = <circle cx={12} cy={12} r={6} />;

/** Strokes use the current color; `data-fill` parts are filled with it too. */
const DRAWINGS = {
  // Broto de três folhas.
  sprout: (
    <>
      <path d="M12 21V11.5M8.5 21h7" />
      <path d="M12 16C8.2 16 5.5 13.6 5.5 10.2 9.2 10.2 12 12.6 12 16Z" />
      <path d="M12 13.6c3.8 0 6.5-2.4 6.5-5.8-3.7 0-6.5 2.4-6.5 5.8Z" />
      <path d="M12 11.5c-1.9-1.8-2.2-4.8 0-7.5 2.2 2.7 1.9 5.7 0 7.5Z" />
    </>
  ),
  // Triângulo de três pontos: só três pontos e o triângulo que os liga.
  "triangle-dots": (
    <>
      <path d="M12 5.5 18.5 17.5H5.5Z" strokeWidth={1.4} />
      <circle cx={12} cy={5.5} r={2.4} data-fill="" />
      <circle cx={18.5} cy={17.5} r={2.4} data-fill="" />
      <circle cx={5.5} cy={17.5} r={2.4} data-fill="" />
    </>
  ),
  // Lamparina de uma chama só.
  lamparina: (
    <>
      <path d="M12 3.5c2.2 2.5 2.6 4.9 0 7-2.6-2.1-2.2-4.5 0-7Z" data-fill="" />
      <path d="M10 14v-2h4v2" />
      <path d="M4.5 14h15c0 3.9-3.4 6-7.5 6s-7.5-2.1-7.5-6Z" />
      <path d="M19.4 15.2c2.3 0 2.3 3-.6 2.6" />
    </>
  ),
  // Dois balões de conversa.
  "speech-bubbles": (
    <>
      <path d="M4.5 4h8.5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H8l-3 3v-3h-.5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
      <path d="M17.5 9.5h2a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H19v3l-3-3h-4.5a1.5 1.5 0 0 1-1.5-1.5V15.5" />
    </>
  ),
  // Lupa.
  lupa: (
    <>
      <circle cx={10} cy={10} r={6} />
      <path d="M14.5 14.5 20 20" strokeWidth={3} />
    </>
  ),
} satisfies Record<PathSymbol, ReactElement>;

const isKnown = (symbol: string): symbol is PathSymbol => Object.hasOwn(DRAWINGS, symbol);

/**
 * The glyph of one symbol as SVG children on the 24-unit grid, in `currentColor`. An id outside the catalog (an old
 * manifest) gets a plain ring, never an empty space.
 */
export function PathGlyph({ symbol, strokeWidth = 2 }: { symbol: string; strokeWidth?: number }) {
  const known = isKnown(symbol);
  return (
    <g fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className="path-glyph" data-symbol={known ? symbol : "plain"}>
      {known ? DRAWINGS[symbol] : PLAIN}
    </g>
  );
}

/**
 * A standalone symbol: the line in the Trilha color over a soft halo of its glow (A2 "line plus glow"). Decorative
 * and hidden from assistive technology: the name is always beside it.
 */
export function PathSymbolIcon({ symbol, color, glow, size = 28 }: { symbol: string; color: string; glow: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" className="shrink-0" data-part="path-symbol">
      <g color={glow} opacity={0.4}>
        <PathGlyph symbol={symbol} strokeWidth={4.5} />
      </g>
      <g color={color}>
        <PathGlyph symbol={symbol} />
      </g>
    </svg>
  );
}

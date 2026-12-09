import type { SceneryKind } from "./planet-math";

/**
 * Drawings of the planet layer (RN-170), from the A3 prototype approved on 08/12/2026: pastel town houses, lamps,
 * trees, the Árvore with the Jardim at its side, one landmark per Região and the figures. Original art, no number, no
 * sign, no door "to enter". Colors outside the band reserved for help (RN-138: no hue 0°–40° with saturation > 40%).
 */
const WALLS = ["#fff6dc", "#e6edfa", "#e3f2d6", "#f0e6fa"] as const;
const ROOFS = ["#3d5a80", "#2f7a5a", "#7a5a9a", "#5a6f8a"] as const;
const LEAVES = ["#2a7a52", "#3f9a66", "#1f5f3f"] as const;

export function SceneryArt({ kind, tone }: { kind: SceneryKind; tone: number }) {
  const wall = WALLS[tone % 4];
  const roof = ROOFS[tone % 4];
  if (kind === "tree") {
    return (
      <svg width="26" height="34" viewBox="0 0 26 34">
        <rect x="11" y="20" width="4" height="14" fill="#7a5537" />
        <circle cx="13" cy="14" r="11" fill={LEAVES[tone % 3]} />
      </svg>
    );
  }
  if (kind === "lamp") {
    return (
      <svg width="16" height="46" viewBox="0 0 16 46">
        <rect x="6.5" y="10" width="3" height="36" fill="#3a4a6a" />
        <rect x="3" y="4" width="10" height="8" rx="3" fill="#3a4a6a" />
        <circle cx="8" cy="9" r="3.5" fill="#ffe9a8" />
      </svg>
    );
  }
  return (
    <svg width="70" height="84" viewBox="0 0 70 84" style={{ overflow: "visible" }}>
      <ellipse cx="35" cy="83" rx="32" ry="4" fill="#000" opacity=".12" />
      {kind === "house-a" ? (
        <>
          <rect x="50" y="14" width="8" height="18" fill={roof} />
          <rect x="8" y="32" width="54" height="52" fill={wall} />
          <rect x="40" y="32" width="22" height="52" fill="#000" opacity=".07" />
          <path d="M2 34 L35 8 L68 34 Z" fill={roof} />
          <path d="M35 8 L68 34 L52 34 Z" fill="#000" opacity=".12" />
          <rect x="14" y="40" width="11" height="11" rx="1" fill="#fff6dc" stroke="#fff" strokeWidth="2" />
          <rect x="45" y="40" width="11" height="11" rx="1" fill="#fff6dc" stroke="#fff" strokeWidth="2" />
          <rect x="14" y="60" width="11" height="11" rx="1" fill="#fff6dc" stroke="#fff" strokeWidth="2" />
          <rect x="30" y="60" width="11" height="24" rx="5" fill="#7a5537" />
          <path d="M27 58 L44 58 L41 54 L30 54 Z" fill={roof} />
          <rect x="46" y="64" width="12" height="7" rx="3" fill="#3f9a66" />
        </>
      ) : kind === "house-b" ? (
        <>
          <rect x="16" y="8" width="38" height="76" fill={wall} />
          <rect x="38" y="8" width="16" height="76" fill="#000" opacity=".07" />
          <rect x="12" y="4" width="46" height="7" rx="1" fill={roof} />
          <rect x="22" y="18" width="9" height="12" rx="4" fill="#fff6dc" />
          <rect x="39" y="18" width="9" height="12" rx="4" fill="#fff6dc" />
          <rect x="22" y="38" width="9" height="12" rx="4" fill="#fff6dc" />
          <rect x="39" y="38" width="9" height="12" rx="4" fill="#fff6dc" />
          <rect x="20" y="50" width="13" height="3" fill={roof} />
          <rect x="37" y="50" width="13" height="3" fill={roof} />
          <rect x="29" y="62" width="12" height="22" rx="6" fill="#7a5537" />
        </>
      ) : (
        <>
          <rect x="4" y="36" width="62" height="48" fill={wall} />
          <rect x="44" y="36" width="22" height="48" fill="#000" opacity=".07" />
          <rect x="2" y="30" width="66" height="7" rx="1" fill={roof} />
          <path d="M4 52 h62 v8 h-62 z" fill="#fff" />
          <path d="M4 52 h8 v8 h-8 z M20 52 h8 v8 h-8 z M36 52 h8 v8 h-8 z M52 52 h8 v8 h-8 z" fill={roof} />
          <rect x="9" y="62" width="26" height="18" rx="1" fill="#cfe8fb" />
          <rect x="44" y="62" width="14" height="22" rx="1" fill="#7a5537" />
        </>
      )}
    </svg>
  );
}

/** The house: the Árvore, with the Jardim (bench and flowers) at its side, one single place (FJ-21, RN-164). */
export function HomeArt() {
  return (
    <svg width="92" height="82" viewBox="0 0 92 82" style={{ overflow: "visible" }}>
      <rect x="31" y="40" width="8" height="40" rx="3" fill="#6b4a2b" />
      <circle cx="35" cy="30" r="24" fill="#1f5f3f" />
      <circle cx="17" cy="42" r="14" fill="#2a7a52" />
      <circle cx="53" cy="42" r="14" fill="#2a7a52" />
      <circle cx="28" cy="24" r="3" fill="#ffb547" />
      <circle cx="44" cy="36" r="3" fill="#ffb547" />
      <rect x="60" y="70" width="22" height="4" rx="2" fill="#6b4a2b" />
      <rect x="63" y="74" width="3" height="8" fill="#6b4a2b" />
      <rect x="76" y="74" width="3" height="8" fill="#6b4a2b" />
      <circle cx="88" cy="78" r="4" fill="#d2aef0" />
    </svg>
  );
}

/** One landmark per Região, chosen by the Trilha's symbol (RN-138 catalog); color from the Trilha. */
export function RegionArt({ symbol, color }: { symbol: string; color: string }) {
  return (
    <svg width="70" height="76" viewBox="0 0 70 76" style={{ overflow: "visible" }}>
      {symbol === "triangle-dots" ? (
        <path d="M12 76 L60 76 L12 14 Z" fill={color} stroke="#ffb547" strokeWidth="2.5" strokeLinejoin="round" />
      ) : symbol === "lamparina" ? (
        <>
          <rect x="33" y="22" width="4" height="54" fill={color} />
          <circle cx="35" cy="18" r="11" fill="#d2aef0" />
          <circle cx="35" cy="18" r="4" fill="#fff" />
        </>
      ) : symbol === "sprout" ? (
        <>
          <rect x="10" y="36" width="50" height="40" rx="3" fill={color} />
          <path d="M4 38 L35 16 L66 38 Z" fill="#86d1a8" />
          <rect x="27" y="52" width="16" height="24" fill="#fff1d6" />
        </>
      ) : symbol === "speech-bubbles" ? (
        <>
          <rect x="33" y="34" width="4" height="42" fill={color} />
          <rect x="6" y="10" width="36" height="24" rx="10" fill="#7fd6e0" />
          <rect x="30" y="2" width="34" height="22" rx="10" fill={color} />
        </>
      ) : symbol === "lupa" ? (
        <>
          <rect x="30" y="40" width="8" height="36" rx="3" fill="#3a4a6a" transform="rotate(-20 34 58)" />
          <circle cx="40" cy="28" r="20" fill="#cfe8fb" stroke={color} strokeWidth="7" />
        </>
      ) : (
        <>
          <rect x="33" y="30" width="4" height="46" fill={color} />
          <circle cx="35" cy="22" r="16" fill={color} />
        </>
      )}
    </svg>
  );
}

const ROBES = { filosofia: "#e6edfa", biblia: "#d9cfb8", judaica: "#d9cfb8" } as const;

/** A figure standing in the street: a simple, respectful portrait, never a caricature (I59). */
export function FigureArt({ tradition }: { tradition: keyof typeof ROBES }) {
  return (
    <svg width="34" height="52" viewBox="0 0 34 52">
      <path d="M5 52 C6 32 11 26 17 26 C23 26 28 32 29 52 Z" fill={ROBES[tradition]} />
      <circle cx="17" cy="16" r="9" fill="#e2b48a" />
      <path d="M9 19 C10 27 13 30 17 30 C21 30 24 27 25 19 C23 22 20 23 17 23 C14 23 11 22 9 19 Z" fill="#c9d0dc" />
      <circle cx="14" cy="16" r="1.2" fill="#14203a" />
      <circle cx="20" cy="16" r="1.2" fill="#14203a" />
    </svg>
  );
}

/** The traveler, with the little lamp already lit (RN-142: the light is given before anything is learned). */
export function TravelerArt() {
  return (
    <svg width="28" height="42" viewBox="0 0 28 42">
      <ellipse cx="14" cy="41" rx="9" ry="2.5" fill="#000" opacity=".15" />
      <circle cx="23" cy="20" r="8" fill="#ffb547" opacity=".35" />
      <rect x="9" y="30" width="3" height="12" rx="1.5" fill="#14203a" />
      <rect x="15" y="30" width="3" height="12" rx="1.5" fill="#14203a" />
      <rect x="6" y="16" width="16" height="17" rx="7" fill="#2f45a3" />
      <circle cx="14" cy="10" r="7" fill="#e2b48a" />
      <path d="M7 9 Q14 1 21 8 L21 6 Q14 -1 7 7 Z" fill="#14203a" />
      <line x1="21" y1="20" x2="23" y2="17" stroke="#6b4a2b" strokeWidth="1.5" />
      <circle cx="23" cy="20" r="3" fill="#ffb547" />
    </svg>
  );
}

/**
 * Light of a Região on the night sky of the Mapa (A2). The Trilha color (RN-138) is dark, for text on paper; on the
 * night it never stands alone: its glow, a light tint of the same hue, draws the halo, the line of light, the ring of
 * the island and the soft glow of the "Sugerida" Parada. Glows are decoration; a test keeps each one at 3:1 or more on
 * the night (UI contrast, RNF-04).
 */

/** Glows of the A2 palette (skill evolum-arte-e-movimento, packages/ui/src/tokens.css). */
const PALETTE: Readonly<Record<string, string>> = {
  "#1f5f3f": "#86d1a8",
  "#2f45a3": "#9fb2ff",
  "#6b3e91": "#d2aef0",
};

const toHex = (value: number) =>
  Math.round(value * 255)
    .toString(16)
    .padStart(2, "0");

/** Same hue, lightness 78%, saturation between 45% and 80%: a light tint that reads on the night. */
function derivedGlow(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const l = (max + min) / 2;
  const s0 = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  const sector = delta === 0 ? 0 : max === r ? ((g - b) / delta) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  const h = (sector * 60 + 360) % 360;
  const s = Math.min(Math.max(s0, 0.45), 0.8);
  const L = 0.78;
  const c = (1 - Math.abs(2 * L - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = L - c / 2;
  const [r1, g1, b1] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return `#${toHex(r1 + m)}${toHex(g1 + m)}${toHex(b1 + m)}`;
}

/** Glow of a Trilha color: the A2 palette value, or a light tint of the same hue. */
export function glowOf(color: string): string {
  const key = color.toLowerCase();
  return PALETTE[key] ?? (/^#[0-9a-f]{6}$/.test(key) ? derivedGlow(key) : "#6fe3ff");
}

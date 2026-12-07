import { error, type Issue } from "./issues.ts";
import type { ContentModel } from "./model.ts";

/**
 * RN-138 and RNF-04: every Trilha has a symbol from the catalog, a name and a color. The color is readable on every
 * surface of every theme where the Mapa draws it, the text on it is readable too, and red and orange stay reserved for
 * help. Pure: no I/O. The drawings of the symbols live in apps/web/lib/screens/map/path-symbols.tsx; a test there keeps
 * both lists equal.
 */

/**
 * Catalog of Trilha symbols (§9.5 and c §3.6): broto de três folhas, triângulo de três pontos, lamparina, dois balões
 * de conversa, lupa. A new id needs its drawing in the same change.
 */
export const PATH_SYMBOLS = ["sprout", "triangle-dots", "lamparina", "speech-bubbles", "lupa"] as const;
export type PathSymbol = (typeof PATH_SYMBOLS)[number];

export interface PathTheme {
  readonly name: string;
  /** Surfaces where the Trilha color is drawn as text or UI (heading pill, page, paper ground of the island). */
  readonly surfaces: Readonly<Record<string, string>>;
  /** Color of text and symbol strokes drawn on top of the Trilha color. */
  readonly onColor: string;
}

/**
 * Themes that exist today: only the light A2 theme (packages/ui/src/tokens.css). On the night sky of the Mapa the
 * Trilha color never stands alone: it sits on the paper of its island, ringed by its light glow (decoration).
 */
export const PATH_THEMES: readonly PathTheme[] = [
  {
    name: "claro (A2)",
    surfaces: { surface: "#ffffff", canvas: "#f6f8fc", mist: "#e6edfa" },
    onColor: "#ffffff",
  },
];

/** WCAG 2.2: 4.5:1 for text, 3:1 for UI. The color is also text (the Region name), so the text bar covers both. */
const TEXT_CONTRAST = 4.5;

/** Red and orange are for help only: hue 0° to 40° with saturation above 40% fails [H, threshold to the ADR]. */
const HELP_HUE_MAX = 40;
const HELP_SATURATION_MIN = 0.4;

const channels = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];

/** Relative luminance (WCAG 2.2). */
export function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contrast ratio between two colors, 1 to 21. */
export function contrastRatio(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

/** Hue in degrees (0 to 360) and HSL saturation (0 to 1). */
export function hueSaturation(hex: string): { hue: number; saturation: number } {
  const [r, g, b] = channels(hex);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  if (delta === 0) return { hue: 0, saturation: 0 };
  const lightness = (max + min) / 2;
  const saturation = delta / (1 - Math.abs(2 * lightness - 1));
  const sector = max === r ? ((g - b) / delta) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return { hue: (sector * 60 + 360) % 360, saturation };
}

export const isHelpHue = (hex: string) => {
  const { hue, saturation } = hueSaturation(hex);
  return hue <= HELP_HUE_MAX && saturation > HELP_SATURATION_MIN;
};

const ratio = (value: number) => value.toFixed(2).replace(".", ",");

/** RN-138 on each Trilha: symbol in the catalog, color readable in every theme, no help hue. */
export function pathLookIssues(model: ContentModel): Issue[] {
  const issues: Issue[] = [];
  const catalog: readonly string[] = PATH_SYMBOLS;
  for (const { file, value } of model.paths.values()) {
    if (!catalog.includes(value.symbol)) {
      issues.push(error(file, "RN-138", `símbolo fora do catálogo de símbolos: ${value.symbol} (use ${PATH_SYMBOLS.join(", ")})`, "symbol"));
    }
    const color = value.color;
    if (isHelpHue(color)) {
      const { hue, saturation } = hueSaturation(color);
      issues.push(
        error(file, "RN-138", `vermelho e laranja são da ajuda: a cor ${color} tem matiz ${Math.round(hue)}° e saturação ${Math.round(saturation * 100)}%`, "color"),
      );
    }
    for (const theme of PATH_THEMES) {
      for (const [name, surface] of Object.entries(theme.surfaces)) {
        const value = contrastRatio(color, surface);
        if (value < TEXT_CONTRAST) {
          issues.push(error(file, "RN-138", `contraste de ${color} sobre ${name} (${surface}) no tema ${theme.name}: ${ratio(value)}:1, abaixo de 4,5:1`, "color"));
        }
      }
      const onColor = contrastRatio(theme.onColor, color);
      if (onColor < TEXT_CONTRAST) {
        issues.push(error(file, "RN-138", `texto ${theme.onColor} sobre ${color} no tema ${theme.name}: ${ratio(onColor)}:1, abaixo de 4,5:1`, "color"));
      }
    }
  }
  return issues;
}

import type { Prefs } from "../../local/profile-db";

/** Applies the chosen text size (RF-03 screen 1, RF-29) to the whole page. */
export function applyFontSize(size: Prefs["font_size"]): void {
  document.documentElement.dataset.fontSize = size;
}

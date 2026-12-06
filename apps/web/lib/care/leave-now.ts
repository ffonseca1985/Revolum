/** Neutral screen for "Sair agora": a numbers lesson of Day 1 (RF-25). */
const NEUTRAL_ROUTE = "/day/1";

/**
 * "Sair agora" (RF-25). `location.replace` swaps the current history entry, and the help and crisis
 * screens are overlays that never created one, so Back cannot find them.
 */
export function leaveNow(): void {
  window.location.replace(NEUTRAL_ROUTE);
}

/** A published Day as the Hoje screen sees it. */
export interface PublishedDay {
  readonly dayNumber: number;
  /** The Day opens with a content warning (R2-I2). */
  readonly contentWarning: boolean;
}

/**
 * RN-26: the Day the Hoje screen suggests: the smallest published Day not done (a Day of pause counts as done once
 * the person tapped "Seguir", RN-27). A Day with a content warning is not suggested when a later Day is already
 * done. Returns null when every published Day is done. Uses only what is done; it stores no new choice (RN-102).
 */
export function suggestNextDay(published: readonly PublishedDay[], done: ReadonlySet<number>): number | null {
  const latestDone = Math.max(0, ...done);
  const candidates = published
    .filter((day) => !done.has(day.dayNumber))
    .filter((day) => !(day.contentWarning && latestDone > day.dayNumber))
    .map((day) => day.dayNumber)
    .sort((a, b) => a - b);
  return candidates[0] ?? null;
}

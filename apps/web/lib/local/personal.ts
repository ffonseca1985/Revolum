import { putValue } from "./idb";
import { openProfileDb, PROFILE_STORES } from "./profile-db";

/**
 * Personal space (§7.2 `personal`): never leaves the device (§8.5 rule 5: no file that fetches may import this one).
 * E6 keeps only the open answer of the onboarding (RF-03 CA2), which comes back on Day 21.
 */
export async function savePersonalAnswer(profileId: string, key: "life_change", text: string): Promise<void> {
  await putValue(await openProfileDb(profileId), PROFILE_STORES.personal, { text, saved_at: new Date().toISOString() }, key);
}

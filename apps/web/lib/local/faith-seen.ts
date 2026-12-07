import { request } from "./idb";
import { openProfileDb, PROFILE_STORES } from "./profile-db";

/**
 * Reader of `faith_seen` (RN-16): ids of the Stories and faith Practices opened at least once. Read-only and device
 * only: nothing here is counted, queued or sent (I7, I11). Kept in its own module so a screen that must not see faith
 * data (the Mapa, §9.1 rule 13) can be kept away from it by import rule.
 */
export async function readFaithSeen(profileId: string): Promise<string[]> {
  const db = await openProfileDb(profileId);
  const keys = await request(db.transaction(PROFILE_STORES.faithSeen).objectStore(PROFILE_STORES.faithSeen).getAllKeys());
  return keys.map(String).sort();
}

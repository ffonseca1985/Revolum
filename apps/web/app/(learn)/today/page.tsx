import { TodayScreen } from "../../../lib/screens/today/today-screen";

// Static shell (§8.6). Build fails if this page ever becomes dynamic.
export const dynamic = "error";

/**
 * Hoje (RF-08): data comes from IndexedDB and the packs, on the client.
 * TODO(E13): weekly consistency (RF-26). Never XP (I48), lost days, delay or countdown here (CA1, CA2).
 */
export default function TodayPage() {
  return <TodayScreen />;
}

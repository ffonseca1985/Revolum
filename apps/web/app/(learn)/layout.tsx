import type { ReactNode } from "react";
import { LearnNav } from "../../lib/navigation/learn-nav";
import "../../lib/screens/game-ui.css";
import "../../lib/screens/lesson-game.css";

/*
 * Learner area (§8.6): a static shell generated at build time and rendered on the client.
 * It never reads the session on the server (no cookies(), headers() or session module; lint rule 8),
 * and the proxy does not run here. Data comes from IndexedDB and the packs.
 */
export default function LearnLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <main className="learn-main">{children}</main>
      <LearnNav />
    </>
  );
}

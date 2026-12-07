import type { ReactNode } from "react";
import { CalmMode } from "../../lib/navigation/calm-mode";
import { LearnNav } from "../../lib/navigation/learn-nav";

/*
 * Learner area (§8.6): a static shell generated at build time and rendered on the client.
 * It never reads the session on the server (no cookies(), headers() or session module; lint rule 8),
 * and the proxy does not run here. Data comes from IndexedDB and the packs.
 */
export default function LearnLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <CalmMode />
      <main className="mx-auto flex max-w-xl flex-col gap-6 px-5 pt-6 pb-28">{children}</main>
      <LearnNav />
    </>
  );
}

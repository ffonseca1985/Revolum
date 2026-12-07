import { LearnMap } from "../../../lib/map/learn-map";

// Static shell (§8.6). Build fails if this page ever becomes dynamic.
export const dynamic = "error";

/** Mapa (RF-42): the Árvore at the center, one Região per Trilha around it. Every Parada opens (I1, I38). */
export default function LearnPage() {
  return <LearnMap />;
}

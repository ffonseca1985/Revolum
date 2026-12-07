import type { NotebookPage } from "@evolum/economy/domain";
import { Card } from "@evolum/ui/card";
import { discoveryCaption, treasureName, type MapLabels } from "./labels";

/**
 * Caderno de descobertas (RF-45, RN-118), in "Eu": only the pages found, in the order they were found. No count, gap,
 * silhouette, "X de Y" or percentage (I41): what each Trecho keeps is announced on the Mapa, never as a hole here.
 */
export function Notebook({ pages, labels }: { pages: readonly NotebookPage[]; labels: MapLabels }) {
  return (
    <Card title="Caderno de descobertas">
      {pages.length === 0 ? (
        <p className="text-lg">As descobertas que você achar no Mapa ficam guardadas aqui.</p>
      ) : (
        <ul className="flex flex-col gap-3" aria-label="Páginas do caderno de descobertas" data-testid="notebook">
          {pages.map((page) => (
            <li key={`${page.kind}:${page.path}:${page.id}`} data-kind={page.kind} className="rounded-xl bg-primary-soft px-4 py-3 text-lg">
              {page.kind === "treasure" ? `Tesouro: ${treasureName(labels, page.id)}` : discoveryCaption(labels, page.id)}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

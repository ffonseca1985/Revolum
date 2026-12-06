import { Card } from "@evolum/ui/card";

// Static shell (§8.6). Build fails if this page ever becomes dynamic.
export const dynamic = "error";

/**
 * Minha Árvore. TODO(E10): the tree projection from @evolum/economy/domain (never regresses, I5).
 */
export default function TreePage() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Minha Árvore</h1>
      <Card title="Sua árvore começa com água">
        <p className="text-lg">Ela cresce com o que você aprende e com o que você faz fora da tela. Ela nunca perde folhas.</p>
      </Card>
    </>
  );
}

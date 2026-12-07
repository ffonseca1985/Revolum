import { Practice } from "../../../lib/screens/practice/practice";
import { TreeScreen } from "../../../lib/screens/tree/tree-screen";

// Static shell (§8.6). Build fails if this page ever becomes dynamic.
export const dynamic = "error";

/**
 * Minha Árvore (RF-16) with Praticar (RN-29a). The tree is projected on the device by @evolum/economy/domain from the
 * local facts (J5); it never regresses (I5). Left for E10: GET /api/me/tree and "De onde vem a imagem da árvore".
 */
export default function TreePage() {
  return (
    <div className="learn-columns flex flex-col gap-5">
      <div className="flex flex-col gap-2 border-b border-[#ceddd3] pb-4">
        <h1 className="editorial-title text-[#183c32]">Minha Árvore</h1>
        <p className="max-w-[54ch] text-lg text-muted">Ela cresce com o que você aprende e com o que você faz fora da tela. Ela nunca perde nada.</p>
      </div>
      <TreeScreen />
      <Practice />
    </div>
  );
}

import { Practice } from "../../../lib/screens/practice/practice";
import { TreeScreen } from "../../../lib/screens/tree/tree-screen";
import { TreeWorld } from "../../../lib/screens/tree/tree-world";

// Static shell (§8.6). Build fails if this page ever becomes dynamic.
export const dynamic = "error";

/**
 * Minha Árvore (RF-16) with Praticar (RN-29a), in the world (opção B de 09/12/2026). The tree is projected on the device
 * by @evolum/economy/domain from the local facts (J5); it never regresses (I5). Left for E10: GET /api/me/tree and
 * "De onde vem a imagem da árvore".
 */
export default function TreePage() {
  return (
    <TreeWorld>
      <TreeScreen />
      <div className="tree-world__practice">
        <Practice />
      </div>
    </TreeWorld>
  );
}

import type { TreeState } from "@evolum/economy/domain";

/**
 * Provisional drawing of the Árvore (J5): simple shapes, no chosen style (FJ-20), no text and no digit inside (RF-16
 * CA7), no withered, locked or empty state (I5, RN-139). Hidden from assistive technology: the list next to it is the
 * equivalent (RF-16). Positions come only from the facts, never from chance (I3). No animation (RNF-18, RF-28).
 */

const WIDTH = 320;
const HEIGHT = 360;
const TRUNK_X = WIDTH / 2;
const GROUND = 250;

export function TreeDrawing({ tree }: { tree: TreeState }) {
  const branches = tree.branches;
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="mx-auto w-full max-w-sm" aria-hidden="true" focusable="false" data-testid="tree-drawing">
      {/* Água (RN-13): always there. */}
      <ellipse data-part="water" cx={TRUNK_X} cy={GROUND + 70} rx={110} ry={22} className="fill-primary-soft" />
      <line x1={20} y1={GROUND} x2={WIDTH - 20} y2={GROUND} className="stroke-line" strokeWidth={2} />
      {/* Raízes (RN-12). */}
      {tree.roots.map((code, index) => {
        const side = index % 2 === 0 ? 1 : -1;
        const spread = 18 + Math.floor(index / 2) * 22;
        return (
          <path
            key={code}
            data-part="root"
            d={`M ${TRUNK_X} ${GROUND} Q ${TRUNK_X + side * spread * 0.5} ${GROUND + 30} ${TRUNK_X + side * spread} ${GROUND + 55}`}
            className="fill-none stroke-ink"
            strokeWidth={3}
            strokeLinecap="round"
          />
        );
      })}
      {/* Tronco. */}
      <rect x={TRUNK_X - 9} y={120} width={18} height={GROUND - 120} rx={6} className="fill-ink" />
      {/* Galhos (RN-14) e Folhas (RN-15). */}
      {branches.map((branch, index) => {
        const side = index % 2 === 0 ? -1 : 1;
        const y = 200 - index * 22;
        const endX = TRUNK_X + side * 95;
        const endY = y - 40;
        return (
          <g key={branch.axis} data-part="branch">
            <path d={`M ${TRUNK_X} ${y} Q ${TRUNK_X + side * 50} ${y - 5} ${endX} ${endY}`} className="fill-none stroke-ink" strokeWidth={5} strokeLinecap="round" />
            {branch.leaves.map((code, leafIndex) => (
              <ellipse
                key={code}
                data-part="leaf"
                cx={endX - side * leafIndex * 16}
                cy={endY - 10 + (leafIndex % 2) * 14}
                rx={9}
                ry={5}
                className="fill-primary"
              />
            ))}
          </g>
        );
      })}
      {/* Jardim (RN-16): beside the tree for adults; not drawn for a minor (RN-130). */}
      {tree.garden !== null ? (
        <g data-part="garden">
          <rect x={WIDTH - 90} y={GROUND - 14} width={70} height={14} rx={7} className="fill-primary-soft" />
          {tree.garden.map((id, index) => (
            <circle key={id} cx={WIDTH - 82 + (index % 6) * 11} cy={GROUND - 20 - Math.floor(index / 6) * 10} r={4} className="fill-primary" />
          ))}
        </g>
      ) : null}
    </svg>
  );
}

import type { TreeState } from "@evolum/economy/domain";

/** Axis names (§1, Eixo). Same words as Aprender. */
export const AXIS_LABELS: Readonly<Record<string, string>> = {
  M: "Mente e números",
  $: "Dinheiro e proteção",
  E: "Emoções e comunicação",
  C: "Corpo e saúde",
  A: "Comida acessível",
  D: "Direitos e acessos",
};

export interface TreeLine {
  readonly part: "water" | "roots" | "branches" | "leaves" | "garden";
  readonly title: string;
  readonly text: string;
}

const names = (codes: readonly string[], labels: Readonly<Record<string, string>>) => codes.map((code) => labels[code] ?? code).join(", ");

/**
 * The accessible list of the Árvore (RF-16, RN-18), in the order TalkBack reads it: Água, Raízes, Galhos, Folhas,
 * Jardim (CA4). Absolute numbers of missions are allowed here; percentages never. A minor has no roots and no garden,
 * and no empty place for them (RN-130, I41).
 */
export function treeLines(tree: TreeState, labels: Readonly<Record<string, string>>): TreeLine[] {
  const lines: TreeLine[] = [{ part: "water", title: "Água", text: "Sua árvore tem água desde o primeiro dia. Ela não depende de nada que você faça." }];
  if (tree.garden !== null) {
    const roots = tree.roots.length;
    lines.push({
      part: "roots",
      title: "Raízes",
      text: roots === 0 ? "Crescem quando você faz ou tenta uma missão fora da tela." : `${roots} ${roots === 1 ? "missão feita ou tentada" : "missões feitas ou tentadas"}.`,
    });
  }
  lines.push({
    part: "branches",
    title: "Galhos",
    text:
      tree.branches.length === 0
        ? "Crescem quando você conclui uma lição."
        : tree.branches
            .map((branch) => {
              const label = AXIS_LABELS[branch.axis] ?? branch.axis;
              const practiced = branch.practiced.filter((code) => !branch.leaves.includes(code));
              return practiced.length > 0 ? `${label} (praticado: ${names(practiced, labels)})` : label;
            })
            .join("; ") + ".",
  });
  lines.push({
    part: "leaves",
    title: "Folhas",
    text: tree.leaves.length === 0 ? "Crescem quando você acerta uma habilidade em dois dias diferentes." : `${names(tree.leaves, labels)}.`,
  });
  if (tree.garden !== null) {
    lines.push({
      part: "garden",
      title: "Jardim",
      text: tree.garden.length === 0 ? "Floresce com as histórias e práticas de fé que você abrir." : "Floresce com as histórias e práticas de fé que você abriu.",
    });
  }
  return lines;
}

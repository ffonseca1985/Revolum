"use client";

import type { ReactNode } from "react";
import { WorldScene } from "../world/world";
import "./tree-world.css";

/** Minha Árvore in the world: night sky, the title in the corner, the tree on its hill (opção B de 09/12/2026). */
export function TreeWorld({ children }: { children: ReactNode }) {
  return (
    <WorldScene sky="night" current="/tree">
      <div className="tree-world">
        <header className="tree-world__head">
          <h1 className="tree-world__title">Minha Árvore</h1>
          <p className="tree-world__lead">Ela cresce com o que você aprende e com o que você faz fora da tela. Ela nunca perde nada.</p>
        </header>
        {children}
      </div>
    </WorldScene>
  );
}

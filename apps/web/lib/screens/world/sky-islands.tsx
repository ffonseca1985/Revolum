import Link from "next/link";
import { HouseReal } from "./art/house-real";
import { TreeReal } from "./art/tree-real";

/**
 * Céu com as ilhas (opção B do modo web, aprovada em 09/12/2026): the tabs are small islands floating in the sky, so
 * nothing sits outside the scene. Plain links with the tab's word always visible (RF-07); no number, no badge. The tab
 * the person is on has no island: they are standing on it.
 */
const ISLANDS = [
  { href: "/today", label: "Hoje", hint: "o que fazer hoje", art: "sun" },
  { href: "/learn", label: "Mapa", hint: "o planeta", art: "globe" },
  { href: "/tree", label: "Minha Árvore", hint: "o que já cresceu", art: "tree" },
  { href: "/me", label: "Eu", hint: "seu perfil", art: "house" },
] as const;

export type IslandHref = (typeof ISLANDS)[number]["href"];

function IslandArt({ art }: { art: (typeof ISLANDS)[number]["art"] }) {
  if (art === "sun") return <span className="sky__sun" />;
  if (art === "globe") return <span className="sky__globe" />;
  if (art === "tree") return <span className="sky__tree"><TreeReal /></span>;
  return <HouseReal shape={0} tone={3} seed={4} scale={0.42} />;
}

export function SkyIslands({ current }: { current: IslandHref }) {
  return (
    <nav className="sky__islands" aria-label="Principal">
      {ISLANDS.filter((island) => island.href !== current).map((island, i) => (
        <Link key={island.href} href={island.href} className={`sky__island sky__island--${i}`}>
          <span className="sky__rock" aria-hidden="true">
            <span className="sky__art">
              <IslandArt art={island.art} />
            </span>
          </span>
          <span className="sky__label">{island.label}</span>
          <span className="sky__hint">{island.hint}</span>
        </Link>
      ))}
    </nav>
  );
}

/**
 * O cosmos da pessoa (fundador, 24/12/2026: "quando eu der zoom mostrar os outros planetas das diferentes pessoas";
 * "Sim e implementa"), in a Judaeo-Christian reading. Pure data, no drawing: who is in the sky around a person's
 * planet, built only from what the person already shares in Muitos Mundos (and, in development, an example).
 *
 * - The planet is the person; her moon reflects the light it receives (no phases to keep, no counts).
 * - The family system: the sun is the father (Gn 37:9-10, José's dream), a creature that receives the light and passes
 *   it on, only if he accepted being shown so; he has no power over anyone's world. Without him the system's light has
 *   no name (Sl 68:5). The mother, if present, is a planet like the others. Minors never appear.
 * - You see only your own family and links. Order and distance of the orbits come from a stable hash, never closeness;
 *   all planets have the same size; nothing says who is online.
 * - Other planets: people the person already talks with (visits approved in Muitos Mundos). No online status, no counts.
 * - Systems that work together (1Co 12; Nm 2) and peoples, galaxies (Gn 15:5): only beauty for now, never sizes.
 * - A Escada de Jacó (Gn 28:12): an arc that rises toward the light and comes down at the other world, only toward a
 *   link both people already accepted. No angels.
 * - A Fonte, the Father of lights (Tg 1:17), above the sun: only diffuse light in the background, never a shape, disc,
 *   figure, name or button.
 */

export interface CosmosPerson {
  readonly id: string;
  readonly name: string;
  readonly color: string;
  /** The Muitos Mundos world to visit (the existing flow decides if and how). */
  readonly worldId: string | null;
  /** Minors never appear in anyone's sky. */
  readonly minor?: boolean;
  /** The mother: a planet beside the sun (with her own moon, as everyone). */
  readonly besideSun?: boolean;
}

export interface FamilySystem {
  /**
   * The father, or whoever stood in for him (grandfather, stepfather, uncle), always self-declared, and shown as the sun
   * only if he himself accepted it (shownAsSun). The sun is a creature: it receives the
   * light and passes it on, and has no power over anyone's world. Absent: the system's light has no name.
   */
  readonly patriarch: (CosmosPerson & { readonly shownAsSun: boolean }) | null;
  readonly members: readonly CosmosPerson[];
}

export interface Connection {
  readonly person: CosmosPerson;
}

/** A link both people already accepted, with someone of another group: reached by Jacob's ladder, not by orbit. */
export interface FarLink {
  readonly person: CosmosPerson;
}

/**
 * A neighboring system that works with this one: decorative, fixed (not from data), no name, no kind, no size; its
 * center is an empty light, not a leader.
 */
export interface Group {
  readonly id: string;
  readonly hue: string;
}

export interface Galaxy {
  readonly id: string;
  readonly far: boolean;
}

/** Jacob's ladder to a system in another galaxy: only shown when both sides agreed. */
export interface Ladder {
  readonly id: string;
  readonly to: CosmosPerson;
  readonly consent: { readonly mine: true; readonly theirs: true };
}

export interface Cosmos {
  readonly me: CosmosPerson;
  /** "Minha família": the family the person formed (she orbits its light). */
  readonly family: FamilySystem;
  /** The family of origin, a second system beside it (same planet sizes, smaller names). */
  readonly origin: FamilySystem | null;
  readonly connections: readonly Connection[];
  readonly groups: readonly Group[];
  readonly galaxies: readonly Galaxy[];
  readonly ladders: readonly Ladder[];
}

/** What the Muitos Mundos view gives (a subset, so this module does not depend on the service). */
export interface WorldsSource {
  readonly meId: string;
  readonly meName: string;
  readonly people: readonly { readonly id: string; readonly name: string; readonly color: string }[];
  readonly approved: readonly { readonly worldId: string; readonly name: string }[];
}

const GROUPS: readonly Group[] = [
  { id: "g1", hue: "#ffe2a8" },
  { id: "g2", hue: "#cfe0ff" },
  { id: "g3", hue: "#ffd0b0" },
  { id: "g4", hue: "#e6dcff" },
  { id: "g5", hue: "#fff1cf" },
];

const ME_COLOR = "#2f45a3";

/**
 * The cosmos of the person. `worlds` is the Muitos Mundos view when signed in (else null: only her own system).
 * `example` (development only) adds an example family she formed, a family of origin with its sun, and a ladder toward
 * an accepted link, all named "exemplo".
 */
export function buildCosmos(worlds: WorldsSource | null, example: boolean): Cosmos {
  const me: CosmosPerson = { id: worlds?.meId ?? "eu", name: worlds?.meName ?? "Você", color: ME_COLOR, worldId: null };
  const color = (id: string, name: string) => worlds?.people.find((p) => p.id === id || p.name === name)?.color ?? "#7a8bb5";
  const adult = (p: CosmosPerson) => !p.minor;
  const connections: Connection[] = (worlds?.approved ?? [])
    .map((a) => {
      const person = worlds?.people.find((p) => a.worldId === p.id || a.worldId.endsWith(p.id) || p.name === a.name);
      return { person: { id: person?.id ?? a.worldId, name: a.name, color: color(person?.id ?? "", a.name), worldId: a.worldId } };
    })
    .filter((c) => adult(c.person));
  let family: FamilySystem = { patriarch: null, members: [] };
  let origin: FamilySystem | null = null;
  const far: FarLink[] = [];
  if (example) {
    // The family she formed: nobody accepted being shown as its sun here, so its light has no name.
    family = {
      patriarch: null,
      members: [
        { id: "ex-conjuge", name: "Cônjuge (exemplo)", color: "#5c7fc0", worldId: null, besideSun: true },
        { id: "ex-filho", name: "Filho adulto (exemplo)", color: "#3f8f6b", worldId: null },
        { id: "ex-neto", name: "Neto (exemplo)", color: "#999999", worldId: null, minor: true },
      ].filter(adult),
    };
    // The family of origin: the father (or who stood in for him) accepted being shown as its sun.
    origin = {
      patriarch: { id: "ex-pai", name: "Pai (exemplo)", color: "#ffcf7a", worldId: null, shownAsSun: true },
      members: [
        { id: "ex-mae", name: "Mãe (exemplo)", color: "#b07ab8", worldId: null, besideSun: true },
        { id: "ex-irmao", name: "Irmão (exemplo)", color: "#4f9fa0", worldId: null },
        { id: "ex-irma", name: "Irmã (exemplo)", color: "#b0553a", worldId: null },
      ].filter(adult),
    };
    // The ladder only toward a link both already accepted: the first approved visit, else an example accepted link.
    const accepted = connections.shift()?.person ?? { id: "ex-longe", name: "Amigo distante (exemplo)", color: "#8a5cc2", worldId: null };
    far.push({ person: accepted });
  }
  const sunOf = (f: FamilySystem): FamilySystem => ({ patriarch: f.patriarch?.shownAsSun ? f.patriarch : null, members: f.members });
  return {
    me,
    family: sunOf(family),
    origin: origin ? sunOf(origin) : null,
    connections,
    groups: GROUPS,
    galaxies: [
      { id: "nossa", far: false },
      { id: "outra", far: true },
    ],
    ladders: far.map((f) => ({ id: `escada-${f.person.id}`, to: f.person, consent: { mine: true, theirs: true } as const })),
  };
}

/** Zoom levels, for the small words by the zoom buttons. */
export type CosmosLevel = "rua" | "planeta" | "familia" | "grupos" | "povos";
export const LEVEL_WORDS: readonly { readonly id: CosmosLevel; readonly word: string }[] = [
  { id: "rua", word: "Rua" },
  { id: "planeta", word: "Planeta" },
  { id: "familia", word: "Família" },
  { id: "grupos", word: "Grupos" },
  { id: "povos", word: "Povos" },
];
export function levelOf(zoom: number): CosmosLevel {
  return zoom < 0.5 ? "rua" : zoom < 2.5 ? "planeta" : zoom < 3.2 ? "familia" : zoom < 3.7 ? "grupos" : "povos";
}

/** Lunar phase angle (0 new, π full) for today, for beauty only. */
export function lunarPhase(now: number): number {
  const synodic = 29.530588853;
  const days = (now - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
  return (((days / synodic) % 1) + 1) % 1 * Math.PI * 2;
}

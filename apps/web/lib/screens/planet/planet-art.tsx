import type { SceneryKind } from "./planet-math";

/**
 * Drawings of the planet layer (RN-170). Original art, no number, no sign, no door "to enter". Colors outside the band
 * reserved for help (RN-138: no hue 0°–40° with saturation > 40%), so the clay roof is a muted, greyish clay.
 *
 * The houses (12/12/2026) follow the Brazilian colonial town (casario of Paraty, Olinda, São Luís) as a feeling, not a
 * copy: pastel walls, white corner pilasters (cunhais), a darker skirting (barrado), framed windows with open shutters,
 * arched wooden doors, channel tiles, a sobrado with a balcony and a corner shop with an awning. Seen in three-quarter
 * view: a lit front, a shaded side and the roof plane, so they read as volumes on the small planet.
 */
const WALLS = ["#fff6dc", "#e6edfa", "#e3f2d6", "#f0e6fa"] as const;
const ROOFS = ["#3d5a80", "#2f7a5a", "#8f786c", "#7a5a9a"] as const;
const LEAVES = ["#2a7a52", "#3f9a66", "#1f5f3f"] as const;
const WOOD = "#7a5537";
const GLASS = "#ffe6a6";
const SHADE = "#14203a";

/** How much bigger than its box each kind is drawn on the planet: the houses grew on 12/12/2026. */
export function artFactor(kind: SceneryKind): number {
  return kind === "tree" ? 1.35 : kind === "lamp" ? 1.25 : 1.5;
}

export function SceneryArt({ kind, tone }: { kind: SceneryKind; tone: number }) {
  if (kind === "tree") return <TreeArt tone={tone} />;
  if (kind === "lamp") return <LampArt />;
  const wall = WALLS[tone % 4]!;
  const roof = ROOFS[tone % 4]!;
  return (
    <svg width="76" height="79" viewBox="0 0 120 124" style={{ overflow: "visible" }}>
      <ellipse cx="60" cy="121" rx="56" ry="5" fill="#000" opacity=".14" />
      {kind === "house-a" ? <ColonialHouse wall={wall} roof={roof} /> : kind === "house-b" ? <Sobrado wall={wall} roof={roof} /> : <CornerShop wall={wall} roof={roof} />}
    </svg>
  );
}

/** A framed window with open shutters and a sill; the glass is warm, as if a lamp were on inside. */
function Window({ x, y, w, h, shutter }: { x: number; y: number; w: number; h: number; shutter: string }) {
  return (
    <g>
      <rect x={x - 4} y={y} width="4" height={h} fill={shutter} />
      <rect x={x + w} y={y} width="4" height={h} fill={shutter} />
      <rect x={x - 1.5} y={y - 1.5} width={w + 3} height={h + 3} rx="1" fill="#fff" />
      <rect x={x} y={y} width={w} height={h} fill={GLASS} />
      <path d={`M${x} ${y} h${w} v${h * 0.35} h-${w} z`} fill="#fff" opacity=".35" />
      <path d={`M${x + w / 2} ${y} v${h} M${x} ${y + h * 0.45} h${w}`} stroke="#fff" strokeWidth="1.4" />
      <rect x={x - 3} y={y + h + 1} width={w + 6} height="2.5" rx="1" fill="#fff" />
    </g>
  );
}

function ArchedDoor({ x, w, top }: { x: number; w: number; top: number }) {
  const r = w / 2;
  return (
    <g>
      <path d={`M${x - 2} 120 V${top + r} A${r + 2} ${r + 2} 0 0 1 ${x + w + 2} ${top + r} V120 Z`} fill="#fff" />
      <path d={`M${x} 120 V${top + r} A${r} ${r} 0 0 1 ${x + w} ${top + r} V120 Z`} fill={WOOD} />
      <path d={`M${x + r} ${top + 2} V120 M${x + 3} ${top + r + 6} h${w / 2 - 5} M${x + r + 2} ${top + r + 6} h${w / 2 - 5}`} stroke="#5e4029" strokeWidth="1.2" />
      <circle cx={x + r - 2.5} cy={top + r + 16} r="1.2" fill="#ffd66b" />
      <rect x={x - 4} y="119" width={w + 8} height="3" rx="1" fill="#c9c3b8" />
    </g>
  );
}

/** Channel tiles: lines running down the roof plane from the ridge to the eave. */
function Tiles({ ridge, eave, n }: { ridge: [number, number, number, number]; eave: [number, number, number, number]; n: number }) {
  let d = "";
  for (let i = 1; i < n; i++) {
    const u = i / n;
    d += `M${(ridge[0] + (ridge[2] - ridge[0]) * u).toFixed(1)} ${(ridge[1] + (ridge[3] - ridge[1]) * u).toFixed(1)} L${(eave[0] + (eave[2] - eave[0]) * u).toFixed(1)} ${(eave[1] + (eave[3] - eave[1]) * u).toFixed(1)} `;
  }
  return <path d={d} stroke={SHADE} strokeWidth="1.1" opacity=".22" fill="none" />;
}

function Bush({ x, y, tone }: { x: number; y: number; tone: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="6" fill={LEAVES[tone % 3]} />
      <circle cx={x + 6} cy={y + 1} r="5" fill={LEAVES[(tone + 1) % 3]} />
      <circle cx={x - 1.5} cy={y - 2} r="2.2" fill="#86d1a8" opacity=".7" />
    </g>
  );
}

/** One-storey colonial house: gable to the street, tiled roof running back, chimney, round window in the gable. */
function ColonialHouse({ wall, roof }: { wall: string; roof: string }) {
  return (
    <g>
      <rect x="70" y="12" width="9" height="22" fill="#b9b2a6" />
      <rect x="68" y="9" width="13" height="4" rx="1" fill="#8d877c" />
      <path d="M80 62 L106 49 L106 107 L80 120 Z" fill={wall} />
      <path d="M80 62 L106 49 L106 107 L80 120 Z" fill={SHADE} opacity=".16" />
      <path d="M80 112 L106 99 L106 107 L80 120 Z" fill={roof} opacity=".85" />
      <path d="M88 82 L98 77 L98 91 L88 96 Z" fill="#fff" />
      <path d="M89.5 83 L96.5 79.5 L96.5 90 L89.5 93.5 Z" fill={GLASS} opacity=".8" />
      <path d="M12 62 L46 33 L80 62 L80 120 L12 120 Z" fill={wall} />
      <rect x="12" y="110" width="68" height="10" fill={roof} opacity=".85" />
      <rect x="12" y="62" width="4" height="58" fill="#fff" />
      <rect x="76" y="62" width="4" height="58" fill="#fff" />
      <path d="M12 62 L80 62" stroke="#fff" strokeWidth="2.5" />
      <circle cx="46" cy="50" r="5" fill="#fff" />
      <circle cx="46" cy="50" r="3.2" fill={GLASS} />
      <path d="M46 31 L70 19 L108 51 L84 64 Z" fill={roof} />
      <path d="M46 31 L70 19 L108 51 L84 64 Z" fill={SHADE} opacity=".12" />
      <Tiles ridge={[46, 31, 70, 19]} eave={[84, 64, 108, 51]} n={7} />
      <path d="M6 66 L46 30 L86 66" fill="none" stroke={roof} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M6 66 L46 30 L86 66" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".35" strokeLinejoin="round" />
      <Window x={21} y={76} w={12} h={18} shutter={roof} />
      <Window x={59} y={76} w={12} h={18} shutter={roof} />
      <ArchedDoor x={40} w={12} top={80} />
      <Bush x={4} y={115} tone={1} />
    </g>
  );
}

/** Two-storey sobrado: parapet in front of the roof, balcony with railing upstairs, cornice between the floors. */
function Sobrado({ wall, roof }: { wall: string; roof: string }) {
  let rail = "";
  for (let x = 24; x <= 72; x += 4) rail += `M${x} 55 V66 `;
  return (
    <g>
      <path d="M22 24 L44 12 L98 12 L80 24 Z" fill={roof} />
      <path d="M78 24 L98 14 L98 108 L78 120 Z" fill={wall} />
      <path d="M78 24 L98 14 L98 108 L78 120 Z" fill={SHADE} opacity=".16" />
      <path d="M78 110 L98 99 L98 108 L78 120 Z" fill={roof} opacity=".85" />
      <path d="M84 40 L93 35 L93 54 L84 59 Z M84 82 L93 77 L93 94 L84 99 Z" fill="#fff" />
      <path d="M85.5 41.5 L91.5 38 L91.5 52.5 L85.5 56 Z M85.5 83.5 L91.5 80 L91.5 92.5 L85.5 96 Z" fill={GLASS} opacity=".8" />
      <rect x="18" y="24" width="60" height="96" fill={wall} />
      <rect x="18" y="110" width="60" height="10" fill={roof} opacity=".85" />
      <rect x="18" y="24" width="4" height="96" fill="#fff" />
      <rect x="74" y="24" width="4" height="96" fill="#fff" />
      <rect x="15" y="19" width="66" height="7" rx="1" fill="#fff" />
      <path d="M81 19 L101 9 L101 16 L81 26 Z" fill="#fff" />
      <path d="M81 19 L101 9 L101 16 L81 26 Z" fill={SHADE} opacity=".12" />
      <rect x="18" y="74" width="60" height="4" fill="#fff" />
      <Window x={27} y={38} w={11} h={24} shutter={roof} />
      <Window x={58} y={38} w={11} h={24} shutter={roof} />
      <rect x="21" y="66" width="54" height="3.5" fill="#e8e2d6" />
      <path d={`M22 55 H74 ${rail}`} stroke={SHADE} strokeWidth="1.3" opacity=".75" fill="none" />
      <Window x={25} y={86} w={11} h={16} shutter={roof} />
      <Window x={60} y={86} w={11} h={16} shutter={roof} />
      <ArchedDoor x={42} w={12} top={86} />
      <circle cx="31" cy="62" r="3" fill="#3f9a66" />
      <circle cx="65" cy="62" r="3" fill="#3f9a66" />
      <circle cx="31" cy="60" r="1.2" fill="#d2aef0" />
    </g>
  );
}

/** The corner shop: low hipped roof, a striped awning over a shop window with fruit and jars, no sign and no text. */
function CornerShop({ wall, roof }: { wall: string; roof: string }) {
  let stripes = "";
  for (let i = 0; i < 6; i++) stripes += `M${10 + i * 11} 70 h5.5 l1.2 12 h-5.5 z `;
  return (
    <g>
      <path d="M90 58 L108 48 L108 110 L90 120 Z" fill={wall} />
      <path d="M90 58 L108 48 L108 110 L90 120 Z" fill={SHADE} opacity=".16" />
      <path d="M90 112 L108 102 L108 110 L90 120 Z" fill={roof} opacity=".85" />
      <path d="M95 74 L103 70 L103 92 L95 96 Z" fill="#fff" />
      <rect x="6" y="58" width="84" height="62" fill={wall} />
      <rect x="6" y="112" width="84" height="8" fill={roof} opacity=".85" />
      <rect x="6" y="58" width="4" height="62" fill="#fff" />
      <rect x="86" y="58" width="4" height="62" fill="#fff" />
      <path d="M2 60 L22 38 L78 38 L94 60 Z" fill={roof} />
      <Tiles ridge={[22, 38, 78, 38]} eave={[2, 60, 94, 60]} n={10} />
      <path d="M78 38 L96 28 L112 50 L94 60 Z" fill={roof} />
      <path d="M78 38 L96 28 L112 50 L94 60 Z" fill={SHADE} opacity=".2" />
      <path d="M2 60 L94 60 L112 50" stroke="#fff" strokeWidth="2" opacity=".5" fill="none" />
      <rect x="12" y="84" width="40" height="28" fill="#fff" />
      <rect x="14" y="86" width="36" height="24" fill="#cfe8fb" />
      <rect x="14" y="99" width="36" height="2" fill="#fff" />
      <circle cx="19" cy="96" r="2.6" fill="#ffd66b" />
      <circle cx="24.5" cy="96.5" r="2.6" fill="#86d1a8" />
      <circle cx="30" cy="96" r="2.6" fill="#ffd66b" />
      <rect x="36" y="91" width="4" height="7" rx="1" fill="#9fb2ff" />
      <rect x="42" y="91" width="4" height="7" rx="1" fill="#d2aef0" />
      <rect x="17" y="104" width="12" height="5" rx="1" fill={WOOD} />
      <rect x="32" y="104" width="12" height="5" rx="1" fill={WOOD} />
      <path d="M6 70 H80 L84 82 H4 Z" fill="#fff" />
      <path d={stripes} fill={roof} />
      <path d="M4 82 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0" fill="#fff" />
      <rect x="60" y="86" width="18" height="34" fill="#fff" />
      <rect x="62" y="88" width="14" height="32" fill={WOOD} />
      <rect x="64" y="91" width="10" height="12" fill={GLASS} opacity=".7" />
      <circle cx="73" cy="108" r="1.1" fill="#ffd66b" />
      <rect x="58" y="119" width="22" height="3" rx="1" fill="#c9c3b8" />
      <rect x="84" y="108" width="12" height="10" rx="1" fill="#a58a6c" />
      <circle cx="87.5" cy="107" r="2.4" fill="#86d1a8" />
      <circle cx="92.5" cy="107" r="2.4" fill="#ffd66b" />
    </g>
  );
}

function TreeArt({ tone }: { tone: number }) {
  return (
    <svg width="30" height="42" viewBox="0 0 30 42" style={{ overflow: "visible" }}>
      <ellipse cx="15" cy="41" rx="11" ry="2.4" fill="#000" opacity=".14" />
      <path d="M13 41 L13.6 22 L16.4 22 L17 41 Z" fill="#6b4a2b" />
      <path d="M15 28 L10 22 M15 26 L20 21" stroke="#6b4a2b" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="15" cy="15" r="11" fill={LEAVES[tone % 3]} />
      <circle cx="8" cy="20" r="7" fill={LEAVES[(tone + 2) % 3]} />
      <circle cx="22" cy="19" r="7.5" fill={LEAVES[(tone + 2) % 3]} />
      <circle cx="11" cy="10" r="4.5" fill="#86d1a8" opacity=".55" />
      <circle cx="19" cy="23" r="5" fill={SHADE} opacity=".12" />
    </svg>
  );
}

/** A colonial street lantern on a post, with a warm, still halo. */
function LampArt() {
  return (
    <svg width="22" height="52" viewBox="0 0 22 52" style={{ overflow: "visible" }}>
      <circle cx="11" cy="11" r="10" fill="#ffe9a8" opacity=".35" />
      <rect x="8" y="48" width="6" height="4" rx="1" fill="#2a3858" />
      <rect x="9.6" y="18" width="2.8" height="31" fill="#3a4a6a" />
      <path d="M5 6 H17 L15 17 H7 Z" fill="#3a4a6a" />
      <path d="M7 8 H15 L13.8 15.5 H8.2 Z" fill="#ffe9a8" />
      <path d="M4 6 L11 1 L18 6 Z" fill="#2a3858" />
    </svg>
  );
}

/** The house: the Árvore, with the Jardim (bench and flowers) at its side, one single place (FJ-21, RN-164). */
export function HomeArt() {
  return (
    <svg width="92" height="82" viewBox="0 0 92 82" style={{ overflow: "visible" }}>
      <rect x="31" y="40" width="8" height="40" rx="3" fill="#6b4a2b" />
      <circle cx="35" cy="30" r="24" fill="#1f5f3f" />
      <circle cx="17" cy="42" r="14" fill="#2a7a52" />
      <circle cx="53" cy="42" r="14" fill="#2a7a52" />
      <circle cx="28" cy="24" r="3" fill="#ffb547" />
      <circle cx="44" cy="36" r="3" fill="#ffb547" />
      <rect x="60" y="70" width="22" height="4" rx="2" fill="#6b4a2b" />
      <rect x="63" y="74" width="3" height="8" fill="#6b4a2b" />
      <rect x="76" y="74" width="3" height="8" fill="#6b4a2b" />
      <circle cx="88" cy="78" r="4" fill="#d2aef0" />
    </svg>
  );
}

/** One landmark per Região, chosen by the Trilha's symbol (RN-138 catalog); color from the Trilha. */
export function RegionArt({ symbol, color }: { symbol: string; color: string }) {
  return (
    <svg width="70" height="76" viewBox="0 0 70 76" style={{ overflow: "visible" }}>
      {symbol === "triangle-dots" ? (
        <path d="M12 76 L60 76 L12 14 Z" fill={color} stroke="#ffb547" strokeWidth="2.5" strokeLinejoin="round" />
      ) : symbol === "lamparina" ? (
        <>
          <rect x="33" y="22" width="4" height="54" fill={color} />
          <circle cx="35" cy="18" r="11" fill="#d2aef0" />
          <circle cx="35" cy="18" r="4" fill="#fff" />
        </>
      ) : symbol === "sprout" ? (
        <>
          <rect x="10" y="36" width="50" height="40" rx="3" fill={color} />
          <path d="M4 38 L35 16 L66 38 Z" fill="#86d1a8" />
          <rect x="27" y="52" width="16" height="24" fill="#fff1d6" />
        </>
      ) : symbol === "speech-bubbles" ? (
        <>
          <rect x="33" y="34" width="4" height="42" fill={color} />
          <rect x="6" y="10" width="36" height="24" rx="10" fill="#7fd6e0" />
          <rect x="30" y="2" width="34" height="22" rx="10" fill={color} />
        </>
      ) : symbol === "lupa" ? (
        <>
          <rect x="30" y="40" width="8" height="36" rx="3" fill="#3a4a6a" transform="rotate(-20 34 58)" />
          <circle cx="40" cy="28" r="20" fill="#cfe8fb" stroke={color} strokeWidth="7" />
        </>
      ) : (
        <>
          <rect x="33" y="30" width="4" height="46" fill={color} />
          <circle cx="35" cy="22" r="16" fill={color} />
        </>
      )}
    </svg>
  );
}

/**
 * Look of each figure, the same as its Guia drawing (content/art/guides): Sócrates bald with a full grey beard and a
 * purple band; Pitágoras with white hair and beard and a blue band. Any other figure gets a plain robe.
 */
const LOOKS: Record<string, { robe: string; band: string; skin: string; hair: string; bald: boolean }> = {
  socrates: { robe: "#f3ede4", band: "#6b3e91", skin: "#bb8261", hair: "#ddd6ca", bald: true },
  pitagoras: { robe: "#eef2fd", band: "#2f45a3", skin: "#c98d62", hair: "#f4f6fb", bald: false },
};
const PLAIN = { filosofia: "#e6edfa", biblia: "#d9cfb8", judaica: "#d9cfb8" } as const;

/** Mark color of a figure on the small map. */
export function figureColor(id: string): string {
  return LOOKS[id]?.band ?? "#4a5570";
}

/** A figure standing in the street: a simple, respectful portrait, never a caricature (I59). */
export function FigureArt({ id, tradition }: { id: string; tradition: keyof typeof PLAIN }) {
  const look = LOOKS[id] ?? { robe: PLAIN[tradition], band: "#4a5570", skin: "#d9a57e", hair: "#c9d0dc", bald: false };
  return (
    <svg width="46" height="76" viewBox="0 0 46 76" style={{ overflow: "visible" }}>
      <ellipse cx="23" cy="73" rx="20" ry="4.5" fill="#ffe9a8" opacity=".55" />
      <ellipse cx="23" cy="73.5" rx="11" ry="2.4" fill="#000" opacity=".16" />
      <path d="M17 70 h5 v3 h-6 z M24 70 h5 l1 3 h-6 z" fill="#6b4a2b" />
      <path d="M11 34 C8 46 7 60 8 71 H38 C39 60 38 46 35 34 C31 31 15 31 11 34 Z" fill={look.robe} />
      <path d="M23 33 C26 45 27 58 26 71 H38 C39 60 38 46 35 34 C31 31 26 32 23 33 Z" fill={SHADE} opacity=".08" />
      <path d="M12 35 C20 42 28 52 33 70 H38 C33 50 24 39 15 33 Z" fill={look.band} />
      <path d="M11 35 C7 42 6 50 8 56 L12 56 C12 50 13 44 15 38 Z" fill={look.robe} />
      <path d="M35 35 C39 42 40 50 38 56 L34 56 C34 50 33 44 31 38 Z" fill={look.robe} />
      <path d="M11 35 C7 42 6 50 8 56 L12 56 C12 50 13 44 15 38 Z" fill={SHADE} opacity=".06" />
      <circle cx="10" cy="57.5" r="2.6" fill={look.skin} />
      <circle cx="36" cy="57.5" r="2.6" fill={look.skin} />
      <rect x="19.5" y="25" width="7" height="7" rx="2" fill={look.skin} />
      <ellipse cx="23" cy="17" rx="9.5" ry="10.5" fill={look.skin} />
      {look.bald ? (
        <path d="M13.6 19 C12.6 14 13.5 11 15 10 C15.5 13 16 15 16.6 17 Z M32.4 19 C33.4 14 32.5 11 31 10 C30.5 13 30 15 29.4 17 Z" fill={look.hair} />
      ) : (
        <path d="M13.2 19 C12 10 17 5.5 23 5.5 C29 5.5 34 10 32.8 19 C31.5 14 30 11.5 27 10.5 C24 12 20 12 17.5 10.8 C15.5 12.5 14 15 13.2 19 Z" fill={look.hair} />
      )}
      <path d="M14 20 C14 30 18 35 23 35 C28 35 32 30 32 20 C30.5 22.5 28.5 24 26.5 24.3 C25.5 25.6 24.4 26 23 26 C21.6 26 20.5 25.6 19.5 24.3 C17.5 24 15.5 22.5 14 20 Z" fill={look.hair} />
      <path d="M20 24.6 Q23 23.2 26 24.6" stroke={SHADE} strokeWidth=".9" fill="none" opacity=".5" />
      <circle cx="19.6" cy="17.4" r="1.1" fill={SHADE} />
      <circle cx="26.4" cy="17.4" r="1.1" fill={SHADE} />
      <path d="M17.6 14.6 Q19.6 13.6 21.4 14.4 M24.6 14.4 Q26.4 13.6 28.4 14.6" stroke={look.hair} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M23 18 q1.4 2.6 -.4 3.2" stroke={SHADE} strokeWidth=".8" fill="none" opacity=".35" />
    </svg>
  );
}

/** Colors of the traveler. */
const SKIN = "#e2b48a";
const SKIN_DARK = "#c99a72";
const JACKET = "#2f45a3";
const JACKET_DARK = "#24378a";
const PANTS = "#22304f";
const PANTS_DARK = "#1a2440";
const SHOE = "#14203a";
const PACK = "#1f5f3f";

function Lamp({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y + 4} r="6.5" fill="#ffb547" opacity=".3" />
      <path d={`M${x} ${y - 3} V${y}`} stroke="#6b4a2b" strokeWidth="1" />
      <rect x={x - 2.6} y={y} width="5.2" height="6.4" rx="1.6" fill="#ffb547" />
      <rect x={x - 1.2} y={y + 1.4} width="2.4" height="3.6" rx="1" fill="#fff1d6" />
    </g>
  );
}

/** The traveler seen from the front (or the back): used as a still drawing in other screens too. */
function FrontView({ back }: { back: boolean }) {
  return (
    <g className="tv-front">
      <g className="tv-bob">
        <g className="tv-fleg tv-fleg-l">
          <rect x="14.6" y="39" width="4.6" height="21" rx="2.3" fill={PANTS} />
          <ellipse cx="16.6" cy="60.6" rx="3.6" ry="2" fill={SHOE} />
        </g>
        <g className="tv-fleg tv-fleg-r">
          <rect x="20.8" y="39" width="4.6" height="21" rx="2.3" fill={PANTS} />
          <ellipse cx="23.4" cy="60.6" rx="3.6" ry="2" fill={SHOE} />
        </g>
        <g className="tv-farm tv-farm-l">
          <rect x="8" y="24" width="4.4" height="15" rx="2.2" fill={JACKET_DARK} />
          <circle cx="10.2" cy="40.4" r="2.1" fill={SKIN} />
        </g>
        <rect x="11" y="22" width="18" height="21" rx="7" fill={JACKET} />
        {back ? <rect className="tv-pack" x="13" y="24.5" width="14" height="14" rx="3" fill={PACK} /> : null}
        <path className="tv-face" d="M20 24 V42" stroke="#fff" strokeWidth=".8" opacity=".4" />
        <path className="tv-face" d="M15.5 22.6 Q20 26 24.5 22.6" stroke="#6fe3ff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <g className="tv-farm tv-farm-r">
          <rect x="27.6" y="24" width="4.4" height="15" rx="2.2" fill={JACKET_DARK} />
          <circle cx="29.8" cy="40.4" r="2.1" fill={SKIN} />
          <Lamp x={29.8} y={43} />
        </g>
        <rect x="17.5" y="18" width="5" height="5" rx="2" fill={SKIN_DARK} />
        <circle cx="20" cy="13" r="8" fill={SKIN} />
        <path className="tv-face" d="M12 12.5 C12 5 16 3.5 20 3.5 C25 3.5 28.4 6 28 12 C25 8.5 18 8.5 12 12.5 Z" fill={SHOE} />
        {back ? <path className="tv-backhair" d="M12 13.5 C11.5 5 16 3.5 20 3.5 C25 3.5 28.6 6 28 13.5 C27.6 17.5 25 20 20 20 C15 20 12.4 17.5 12 13.5 Z" fill={SHOE} /> : null}
        <g className="tv-face">
          <circle cx="17.2" cy="13.6" r="1.05" fill={SHOE} />
          <circle cx="22.8" cy="13.6" r="1.05" fill={SHOE} />
          <path d="M18 16.8 Q20 18.2 22 16.8" stroke={SHOE} strokeWidth=".9" fill="none" strokeLinecap="round" />
          <circle cx="15.6" cy="16" r="1.2" fill="#ffb547" opacity=".25" />
          <circle cx="24.4" cy="16" r="1.2" fill="#ffb547" opacity=".25" />
        </g>
      </g>
    </g>
  );
}

/** The traveler in profile, facing right, with jointed limbs: hip, knee and shoulder turn while walking. */
function SideView() {
  const leg = (cls: string, fill: string) => (
    <g className={`tv-thigh ${cls}`}>
      <rect x="17.7" y="39" width="4.8" height="12" rx="2.4" fill={fill} />
      <g className="tv-shin">
        <rect x="17.9" y="49" width="4.4" height="11.4" rx="2.2" fill={fill} />
        <path d="M17.6 59 h5.2 q3.6 0 4 2.6 h-9.2 z" fill={SHOE} />
      </g>
    </g>
  );
  const arm = (cls: string, fill: string, skin: string, lamp: boolean) => (
    <g className={`tv-arm ${cls}`}>
      <rect x="17.8" y="23.5" width="4.4" height="9.5" rx="2.2" fill={fill} />
      <g className="tv-fore">
        <rect x="18" y="31" width="4" height="8" rx="2" fill={fill} />
        <circle cx="20" cy="39.6" r="2" fill={skin} />
        {lamp ? <Lamp x={20} y={42.2} /> : null}
      </g>
    </g>
  );
  return (
    <g className="tv-side">
      <g className="tv-bob">
        {arm("tv-arm-b", JACKET_DARK, SKIN_DARK, false)}
        {leg("tv-leg-b", PANTS_DARK)}
        <rect x="9.6" y="24.5" width="6.4" height="14" rx="2.6" fill={PACK} />
        <rect x="14" y="22" width="12.4" height="20.5" rx="6" fill={JACKET} />
        <path d="M16 23.4 L14.6 34" stroke={PACK} strokeWidth="1.6" strokeLinecap="round" />
        {leg("tv-leg-f", PANTS)}
        <rect x="18" y="18" width="5" height="5" rx="2" fill={SKIN_DARK} />
        <circle cx="21" cy="13" r="8" fill={SKIN} />
        <path d="M13 13.6 C12.4 6 16.4 3.6 21 3.6 C25.4 3.6 28.6 6 28.8 10.6 C25.6 8.6 22 9 19.8 11.6 C18.6 14.4 17 17 14.6 18.4 C13.6 17 13.1 15.4 13 13.6 Z" fill={SHOE} />
        <circle cx="19.4" cy="14.2" r="1.7" fill={SKIN_DARK} />
        <circle cx="25.6" cy="13.2" r="1.05" fill={SHOE} />
        <path d="M28.6 13.4 q1.4 1.4 -.2 2.4" stroke={SKIN_DARK} strokeWidth="1" fill="none" strokeLinecap="round" />
        <path d="M24.6 17 q1.6 .8 3 -.2" stroke={SHOE} strokeWidth=".8" fill="none" strokeLinecap="round" />
        {arm("tv-arm-f", JACKET, SKIN, true)}
      </g>
    </g>
  );
}

/**
 * The traveler, with the little lamp already lit (RN-142: the light is given before anything is learned). `walker`
 * adds the profile drawing; which one shows, and whether the limbs move, comes from `data-face` and `data-walk` on the
 * parent (planet.css), set by the planet layer only while the traveler walks.
 */
/**
 * The traveler crossing the desert (19/12/2026: "ele anda de lado"): the side view walks, the front view shows on
 * arrival. Which one shows, and the stride, are set by desert-moment.css; with reduced motion only the front shows.
 */
export function CrossingArt() {
  return (
    <svg className="tv tv--crossing" viewBox="0 0 40 64" style={{ overflow: "visible" }} aria-hidden="true" focusable="false">
      <ellipse cx="20" cy="62" rx="10" ry="2.6" fill="#000" opacity=".18" />
      <FrontView back={false} />
      <SideView />
    </svg>
  );
}

export function TravelerArt({ walker = false }: { walker?: boolean }) {
  return (
    <svg className="tv" width={walker ? 34 : 27} height={walker ? 54 : 42} viewBox="0 0 40 64" style={{ overflow: "visible" }}>
      <ellipse cx="20" cy="62" rx="10" ry="2.6" fill="#000" opacity=".16" />
      <FrontView back={walker} />
      {walker ? <SideView /> : null}
    </svg>
  );
}

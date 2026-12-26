import { useId } from "react";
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
 * The people of the planet (23/12/2026, fundador: "esses personagens parecem jogos do atari, quero que pareçam mais
 * reais"). One adult body, about 7½ heads tall, drawn in a 40 × 64 box with the feet on y = 62: tapered limbs with
 * knees and elbows, hands, clothes with folds, soft round shading lit from above (the sun and the moon cross the sky
 * from left to right, so no side is always the lit one), a warm rim on both edges and a contact shadow. Faces are quiet: small eyes,
 * brows, a nose and a mouth line, never big cartoon eyes. Symmetric parts are drawn once and mirrored.
 */
function mirror(d: string): string {
  return d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x: string, y: string) => `${+(40 - Number(x)).toFixed(2)} ${y}`);
}

/** A unique, url-safe prefix for the gradients of one drawing. */
function useShadeId(): string {
  return `ev${useId().replace(/[^A-Za-z0-9]/g, "")}`;
}

/** The light gradients every person uses: a round shade across each limb, a glow for the lantern and a top light for the head. */
function Shades({ p }: { p: string }) {
  return (
    <defs>
      <linearGradient id={`${p}s`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#0b1020" stopOpacity=".36" />
        <stop offset=".3" stopColor="#0b1020" stopOpacity=".04" />
        <stop offset=".5" stopColor="#fff8ea" stopOpacity=".14" />
        <stop offset=".7" stopColor="#0b1020" stopOpacity=".04" />
        <stop offset="1" stopColor="#0b1020" stopOpacity=".36" />
      </linearGradient>
      <radialGradient id={`${p}g`}>
        <stop offset="0" stopColor="#ffd27a" stopOpacity=".7" />
        <stop offset=".35" stopColor="#ffc35a" stopOpacity=".32" />
        <stop offset="1" stopColor="#ffb547" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${p}h`} cx=".5" cy=".26" r=".85">
        <stop offset="0" stopColor="#fff4e2" stopOpacity=".4" />
        <stop offset=".42" stopColor="#fff4e2" stopOpacity="0" />
        <stop offset="1" stopColor="#3a1606" stopOpacity=".34" />
      </radialGradient>
    </defs>
  );
}

/** A filled shape with its shading on top; `dark` pushes it into the shadow (the far arm and leg). */
function Shape({ d, fill, p, dark = 0, head = false }: { d: string; fill: string; p: string; dark?: number; head?: boolean }) {
  return (
    <>
      <path d={d} fill={fill} />
      <path d={d} fill={`url(#${p}${head ? "h" : "s"})`} />
      {dark ? <path d={d} fill="#0b1020" opacity={dark} /> : null}
    </>
  );
}

/** Contact shadow right under the feet. */
function Ground({ wide = 1 }: { wide?: number }) {
  return (
    <g aria-hidden="true">
      <ellipse cx="20" cy="62.1" rx={7.5 * wide} ry="1.5" fill="#0b1020" opacity=".16" />
      <ellipse cx="20" cy="62" rx={4.6 * wide} ry=".9" fill="#0b1020" opacity=".22" />
    </g>
  );
}

/** The lit lantern (RN-142), hanging from the hand at (x, y). */
function Lamp({ x, y, p, tilt = 0 }: { x: number; y: number; p: string; tilt?: number }) {
  return (
    <g transform={tilt ? `rotate(${tilt} ${x} ${y})` : undefined}>
      <circle cx={x} cy={y + 3.2} r="6.5" fill={`url(#${p}g)`} />
      <path d={`M${x - 0.8} ${y + 1} C${x - 0.8} ${y - 0.2} ${x + 0.8} ${y - 0.2} ${x + 0.8} ${y + 1}`} stroke="#3a3326" strokeWidth=".35" fill="none" />
      <path d={`M${x - 1.5} ${y + 1.4} L${x + 1.5} ${y + 1.4} L${x + 1} ${y + 0.8} L${x - 1} ${y + 0.8} Z`} fill="#3a3a3a" />
      <rect x={x - 1.25} y={y + 1.4} width="2.5" height="3.3" rx=".5" fill="#ffcf6b" />
      <rect x={x - 0.55} y={y + 2.1} width="1.1" height="2" rx=".45" fill="#fff6dc" />
      <path d={`M${x - 1.25} ${y + 1.4} V${y + 4.7} M${x + 1.25} ${y + 1.4} V${y + 4.7}`} stroke="#3a3326" strokeWidth=".25" />
      <rect x={x - 1.55} y={y + 4.6} width="3.1" height=".7" rx=".3" fill="#3a3a3a" />
    </g>
  );
}

/* Front view. */
const LEG_L = "M15.2 32.2 C16.6 31.6 18.6 31.6 20.1 32.4 L19.5 41 C19.4 44 19.5 46 19.5 47.6 C19.6 50.4 19.3 55 19 59.6 L16.8 59.6 C16.4 56 15.8 52 16 48.6 C16.1 46.6 16.2 45.6 15.9 42.5 C15.6 39 15.2 35.6 15.2 32.2 Z";
const SHOE_L = "M16.5 59.1 L19.2 59.1 C19.6 60 19.8 61.2 19.5 62 L15.7 62 C15.4 61.3 15.8 60 16.5 59.1 Z";
const KNEE_L = "M16.4 46.8 C17.2 47.2 18.3 47.2 19.2 46.7";
const ARM_L = "M14.6 14.5 C15.9 14.1 16.9 15 16.8 16.6 L16.3 23.6 C16.3 26.2 16 28.8 15.9 31.4 L13.6 31.4 C13.4 28.8 13.1 26.2 13 23.8 L13.1 16.6 C13.2 15.4 13.7 14.7 14.6 14.5 Z";
const CUFF_L = "M13.55 30.3 L15.95 30.3 L15.9 31.6 L13.6 31.6 Z";
const ELBOW_L = "M13.2 23.7 C14 24 15.2 24 16.2 23.5";
const HAND_L = "M13.7 31.4 C13.3 32.4 13.3 33.9 14.1 34.7 C14.6 35.1 15.4 35 15.7 34.3 C16 33.4 16 32.4 15.8 31.4 Z";
const TORSO = "M15.3 14.3 C16.8 13.5 18.4 13.2 20 13.2 C21.6 13.2 23.2 13.5 24.7 14.3 C25.5 14.8 25.7 16 25.5 17.6 C25.2 20 24.7 22.4 24.6 24.6 C24.7 27.6 25 30.8 25.2 33.8 C23.5 34.5 21.8 34.8 20 34.8 C18.2 34.8 16.5 34.5 14.8 33.8 C15 30.8 15.3 27.6 15.4 24.6 C15.3 22.4 14.8 20 14.5 17.6 C14.3 16 14.5 14.8 15.3 14.3 Z";
const NECK = "M18.7 11 L21.3 11 L21.6 13.9 C20.6 14.3 19.4 14.3 18.4 13.9 Z";
const HEAD = "M20 4.2 C22.5 4.2 23.4 6.2 23.3 8.4 C23.2 10.7 21.9 12.2 20 12.2 C18.1 12.2 16.8 10.7 16.7 8.4 C16.6 6.2 17.5 4.2 20 4.2 Z";
const RIM = "M25.4 17.6 C25.1 20 24.6 22.4 24.5 24.6 C24.6 27.6 24.9 30.8 25.1 33.6";
const STRAP_L = "M16.9 14 C16.7 17.5 16.5 20.5 16.9 24.2";
const HAIR = [
  "M16.6 8.4 C16.2 5 17.8 3.6 20.1 3.6 C22.6 3.6 23.9 5 23.4 8.3 C23.1 6.9 22.6 6.1 21.7 5.8 C20.4 6.5 18.7 6.4 17.7 5.9 C17.1 6.5 16.8 7.3 16.6 8.4 Z",
  "M16.5 9 C16 5 17.8 3.5 20 3.5 C22.4 3.5 24 5 23.5 9 C23.6 11 23.9 12.8 24.4 14.2 C23.6 14.4 22.9 14.2 22.6 13.6 C23 11 23 8 22.2 6.4 C20.8 7 18.8 6.8 17.8 6.2 C17 8 16.9 11 17.4 13.6 C17.1 14.2 16.4 14.4 15.6 14.2 C16.1 12.8 16.4 11 16.5 9 Z",
  "M16.8 8 C16.6 5.2 18 4 20 4 C22 4 23.4 5.2 23.2 8 C22.9 6.8 22.4 6 21.5 5.9 C20.4 6.1 19.4 6.1 18.4 5.9 C17.6 6.1 17.1 6.8 16.8 8 Z",
] as const;
const HAIR_LONG_BACK = "M16.4 8 C16 11 15.8 13 15.4 14.4 L24.6 14.4 C24.2 13 24 11 23.6 8 Z";
const BACK_HAIR = "M16.6 8.6 C16.2 4.9 17.9 3.6 20 3.6 C22.3 3.6 23.8 4.9 23.4 8.6 C23.3 10.4 22.7 11.4 21.8 11.8 C20.6 12.1 19.4 12.1 18.2 11.8 C17.3 11.4 16.7 10.4 16.6 8.6 Z";
const PACK_BACK = "M15.8 16 C15.8 15 16.6 14.5 17.6 14.5 L22.4 14.5 C23.4 14.5 24.2 15 24.2 16 L24.4 27.4 C24.4 28.4 23.6 29 22.6 29 L17.4 29 C16.4 29 15.6 28.4 15.6 27.4 Z";
const PACK_FLAP = "M15.8 16 C15.8 15 16.6 14.5 17.6 14.5 L22.4 14.5 C23.4 14.5 24.2 15 24.2 16 L24.2 19.6 C21.4 20.4 18.6 20.4 15.8 19.6 Z";

/** Colors of one person. */
interface Palette {
  readonly jacket: string;
  readonly pants: string;
  readonly skin: string;
  readonly hair: string;
  readonly shoe: string;
  readonly pack: string;
  readonly shirt: string;
}

/** A quiet face seen from the front: brows, small eyes, nose and mouth line. */
function FaceFront({ hair }: { hair: string }) {
  return (
    <>
      <path d="M18.1 7.55 C18.5 7.3 19.1 7.3 19.5 7.5 M20.5 7.5 C20.9 7.3 21.5 7.3 21.9 7.55" stroke={hair} strokeWidth=".34" strokeLinecap="round" fill="none" />
      <ellipse cx="18.85" cy="8.55" rx=".3" ry=".36" fill="#1c140f" />
      <ellipse cx="21.15" cy="8.55" rx=".3" ry=".36" fill="#1c140f" />
      <path d="M20.15 8.9 C20.4 9.6 20.45 10 20 10.15 C19.85 10.2 19.7 10.15 19.6 10.1" stroke="#5a3020" strokeWidth=".26" strokeLinecap="round" fill="none" opacity=".55" />
      <path d="M19.3 10.95 C19.8 11.15 20.3 11.15 20.75 10.95" stroke="#7a3e30" strokeWidth=".3" strokeLinecap="round" fill="none" opacity=".75" />
    </>
  );
}

/**
 * An adult seen from the front (or the back, with `back`), shared by the traveler and the people of the town. `kind`
 * names the moving parts: `tv-*` for the traveler (planet.css), `pr-*` for PersonReal (world/art/art.css).
 */
function FrontBody({ p, c, kind, hairstyle = 0, bag = false, lantern = false, back = false }: { p: string; c: Palette; kind: "tv" | "pr"; hairstyle?: 0 | 1 | 2; bag?: boolean; lantern?: boolean; back?: boolean }) {
  const tv = kind === "tv";
  const part = (name: "leg" | "arm", side: "l" | "r") => (tv ? `tv-f${name} tv-f${name}-${side}` : `pr-${name} pr-${name}--${side}`);
  const face = tv ? "tv-face" : undefined;
  const leg = (side: "l" | "r") => {
    const m = side === "r";
    return (
      <g className={part("leg", side)}>
        <Shape d={m ? mirror(LEG_L) : LEG_L} fill={c.pants} p={p} />
        <path d={m ? mirror(KNEE_L) : KNEE_L} stroke="#0b1020" strokeWidth=".3" fill="none" opacity=".25" />
        <Shape d={m ? mirror(SHOE_L) : SHOE_L} fill={c.shoe} p={p} />
        <path d={m ? "M21.2 59.6 L23.2 59.6" : "M16.8 59.6 L18.8 59.6"} stroke="#fff" strokeWidth=".3" opacity=".18" />
      </g>
    );
  };
  const arm = (side: "l" | "r") => {
    const m = side === "r";
    return (
      <g className={part("arm", side)}>
        <Shape d={m ? mirror(ARM_L) : ARM_L} fill={c.jacket} p={p} />
        <path d={m ? mirror(ELBOW_L) : ELBOW_L} stroke="#0b1020" strokeWidth=".3" fill="none" opacity=".22" />
        <path d={m ? mirror(CUFF_L) : CUFF_L} fill="#0b1020" opacity=".22" />
        <Shape d={m ? mirror(HAND_L) : HAND_L} fill={c.skin} p={p} />
        {m && lantern ? <Lamp x={25.2} y={34.6} p={p} /> : null}
      </g>
    );
  };
  const body = (
    <>
      {hairstyle === 1 ? <path d={HAIR_LONG_BACK} fill={c.hair} /> : null}
      {leg("l")}
      {leg("r")}
      <Shape d={TORSO} fill={c.jacket} p={p} />
      <path d="M15.6 24.8 C16.6 25.6 17.8 25.8 18.8 25.4 M24.4 26.6 C23.4 27.2 22.4 27.3 21.6 27 M14.9 32.8 C18 33.8 22 33.8 25.1 32.8" stroke="#0b1020" strokeWidth=".32" fill="none" opacity=".2" />
      <path d={`${RIM} ${mirror(RIM)}`} stroke="#fff4dc" strokeWidth=".35" fill="none" opacity=".4" />
      <g className={face}>
        <path d="M18.5 13.5 L20 16.6 L21.5 13.5 C21 13.3 19 13.3 18.5 13.5 Z" fill={c.shirt} />
        <path d="M18.2 13.6 L20 17.4 L18.9 13.4 Z M21.8 13.6 L20 17.4 L21.1 13.4 Z" fill="#0b1020" opacity=".28" />
        <path d="M20 17.4 V34.6 M16.4 29.2 L18.4 29.6 M23.6 29.2 L21.6 29.6" stroke="#0b1020" strokeWidth=".3" fill="none" opacity=".3" />
        {bag ? <path d={`${STRAP_L} ${mirror(STRAP_L)}`} stroke={c.pack} strokeWidth=".95" strokeLinecap="round" fill="none" /> : null}
      </g>
      {tv && bag && back ? (
        <g className="tv-pack">
          <Shape d={PACK_BACK} fill={c.pack} p={p} />
          <path d={PACK_FLAP} fill="#fff" opacity=".1" />
          <path d="M15.8 19.6 C18.6 20.4 21.4 20.4 24.2 19.6 M18 23.4 H22" stroke="#0b1020" strokeWidth=".35" fill="none" opacity=".3" />
        </g>
      ) : null}
      {arm("l")}
      {arm("r")}
      <Shape d={NECK} fill={c.skin} p={p} dark={0.16} />
      <ellipse cx="16.75" cy="8.7" rx=".55" ry=".95" fill={c.skin} />
      <ellipse cx="23.25" cy="8.7" rx=".55" ry=".95" fill={c.skin} />
      <ellipse cx="16.75" cy="8.7" rx=".55" ry=".95" fill="#3a1606" opacity=".2" />
      <Shape d={HEAD} fill={c.skin} p={p} head />
      <g className={face}>
        <FaceFront hair={c.hair} />
      </g>
      <path d={HAIR[hairstyle]} fill={c.hair} />
      <path d={HAIR[hairstyle]} fill={`url(#${p}h)`} opacity=".7" />
      {tv && back ? <path className="tv-backhair" d={BACK_HAIR} fill={c.hair} /> : null}
    </>
  );
  return tv ? (
    <g className="tv-front">
      <g className="tv-bob">{body}</g>
    </g>
  ) : (
    <g>{body}</g>
  );
}

/* Side view, facing right. Joints: hip (20, 31.5), knee (20, 46.6), shoulder (20, 15.6), elbow (20, 24). */
const THIGH_S = "M17.5 31 C18.6 30 21.8 30.1 22.6 31.6 C22.9 35.4 22.4 40.6 21.7 46.8 L18.5 46.8 C18.3 43.6 17.6 40 17.4 36.4 C17.3 34.4 17.3 32.6 17.5 31 Z";
const SHIN_S = "M18.5 46.2 L21.7 46.2 C21.7 50.4 21.4 55 21.3 59.6 L19.3 59.6 C19.2 57.4 18.6 55.4 18.2 52.6 C17.9 50.4 18.1 48 18.5 46.2 Z";
const SHOE_S = "M19 59.1 L21.5 59.1 C22.9 59.5 24.3 60.1 24.8 61 C25 61.6 24.7 62 24.1 62 L18.8 62 C18.6 61 18.7 60 19 59.1 Z";
const UPPER_S = "M18.3 15.2 C19 14.2 21.2 14.2 21.8 15.4 L21.4 24.4 L18.6 24.4 C18.3 21.4 18.2 18.2 18.3 15.2 Z";
const FORE_S = "M18.65 23.8 L21.35 23.8 C21.3 26.6 21.1 29.2 21 31.6 L19.1 31.6 C19 29.2 18.8 26.6 18.65 23.8 Z";
const HAND_S = "M19.1 31.5 C18.8 32.6 19 33.9 19.8 34.5 C20.4 34.8 21.1 34.4 21.2 33.6 C21.3 32.8 21.2 32.1 21 31.5 Z";
const TORSO_S = "M17.2 14.5 C18.4 13.6 21 13.4 22.6 14.1 C23.6 14.7 24 16.1 23.9 17.8 C23.8 20.2 23.2 22.4 23 24.6 C23.1 27.8 23.4 30.8 23.6 33.8 C21.6 34.6 19 34.6 16.8 34 C16.9 30.8 17.1 27.6 17.1 24.6 C16.7 21.8 16.3 18.8 16.4 16.4 C16.5 15.5 16.8 14.9 17.2 14.5 Z";
const PACK_S = "M13.4 16.2 C13.4 15.1 14.2 14.4 15.3 14.4 L17.4 14.6 L17.1 28.8 L15 28.8 C14 28.8 13.3 28 13.3 27 Z";
const NECK_S = "M19.4 11 L21.7 11 L22 13.9 C21 14.3 20 14.3 19.1 14 Z";
const HEAD_S = "M17 8.7 C16.6 5.4 18.2 4 20.3 4 C22.4 4 23.7 5.4 23.8 7.6 C23.9 8 24.1 8.5 24.5 9.2 C24.6 9.4 24.4 9.6 23.9 9.7 L23.9 10.5 C23.8 11.5 22.9 12.2 21.6 12.2 C19.4 12.2 17.4 11 17 8.7 Z";
const HAIR_S = "M16.9 9.4 C16.2 5.2 18.2 3.5 20.6 3.5 C22.6 3.5 23.9 4.6 24 6.4 C23 5.9 21.8 6 21.1 6.5 C20.6 7 20.4 7.6 20.6 8 C20 7.6 19.4 7.7 19.2 8.3 C19 9 18.6 9.8 18 10.4 C17.5 10.2 17.1 9.9 16.9 9.4 Z";

/** Colors of the traveler. */
const TRAVELER_COLORS: Palette = { jacket: "#2f45a3", pants: "#2a3446", skin: "#c99a74", hair: "#2a1c14", shoe: "#1a1a24", pack: "#1f5f3f", shirt: "#ece6da" };

/** The traveler in profile, facing right, with jointed limbs: hip, knee, shoulder and elbow turn while walking. */
function SideView({ p }: { p: string }) {
  const c = TRAVELER_COLORS;
  const leg = (cls: string, dark: number) => (
    <g className={`tv-thigh ${cls}`}>
      <Shape d={THIGH_S} fill={c.pants} p={p} dark={dark} />
      <g className="tv-shin">
        <Shape d={SHIN_S} fill={c.pants} p={p} dark={dark} />
        <Shape d={SHOE_S} fill={c.shoe} p={p} dark={dark} />
      </g>
    </g>
  );
  const arm = (cls: string, dark: number, lamp: boolean) => (
    <g className={`tv-arm ${cls}`}>
      <Shape d={UPPER_S} fill={c.jacket} p={p} dark={dark} />
      <g className="tv-fore">
        <Shape d={FORE_S} fill={c.jacket} p={p} dark={dark} />
        <path d="M19.05 30.5 L21.05 30.5 L21 31.7 L19.1 31.7 Z" fill="#0b1020" opacity=".22" />
        <Shape d={HAND_S} fill={c.skin} p={p} dark={dark} />
        {lamp ? <Lamp x={20.1} y={34.6} p={p} tilt={12} /> : null}
      </g>
    </g>
  );
  return (
    <g className="tv-side">
      <g className="tv-bob">
        {arm("tv-arm-b", 0.28, false)}
        {leg("tv-leg-b", 0.28)}
        {leg("tv-leg-f", 0)}
        <Shape d={PACK_S} fill={c.pack} p={p} />
        <path d="M13.4 19.4 L17.3 19 M14.2 23.6 L16.8 23.4" stroke="#0b1020" strokeWidth=".35" opacity=".3" />
        <Shape d={TORSO_S} fill={c.jacket} p={p} />
        <path d="M23.8 17.8 C23.7 20.2 23.1 22.4 22.9 24.6 C23 27.8 23.3 30.8 23.5 33.6 M17.3 26 C17.3 28.6 17.1 31 17 33.6" stroke="#fff4dc" strokeWidth=".35" fill="none" opacity=".4" />
        <path d="M17 32.9 C19 33.6 21.6 33.6 23.5 32.9 M17.4 25.4 C18.6 26 19.8 26 20.8 25.6" stroke="#0b1020" strokeWidth=".32" fill="none" opacity=".22" />
        <path d="M21.6 13.7 L22.7 14.2 L22.4 15.2 Z" fill={c.shirt} opacity=".9" />
        <path d="M18 14.4 C19.8 14.1 21 15 21.2 16.6 C21.4 19 21.3 21.6 21.1 24" stroke={c.pack} strokeWidth=".95" strokeLinecap="round" fill="none" />
        <Shape d={NECK_S} fill={c.skin} p={p} dark={0.16} />
        <Shape d={HEAD_S} fill={c.skin} p={p} head />
        <ellipse cx="20.2" cy="8.8" rx=".55" ry=".95" fill={c.skin} />
        <ellipse cx="20.2" cy="8.8" rx=".55" ry=".95" fill="#3a1606" opacity=".22" />
        <path d="M22.3 7.4 C22.8 7.2 23.3 7.3 23.6 7.5" stroke={c.hair} strokeWidth=".34" strokeLinecap="round" fill="none" />
        <ellipse cx="22.85" cy="8.25" rx=".22" ry=".34" fill="#1c140f" />
        <path d="M23.35 10.6 C23.6 10.7 23.8 10.65 23.95 10.5" stroke="#7a3e30" strokeWidth=".28" strokeLinecap="round" fill="none" opacity=".75" />
        <path d={HAIR_S} fill={c.hair} />
        <path d={HAIR_S} fill={`url(#${p}h)`} opacity=".7" />
        {arm("tv-arm-f", 0, true)}
      </g>
    </g>
  );
}

/**
 * The traveler crossing the desert (19/12/2026: "ele anda de lado"): the side view walks, the front view shows on
 * arrival. Which one shows, and the stride, are set by desert-moment.css; with reduced motion only the front shows.
 */
export function CrossingArt() {
  const p = useShadeId();
  return (
    <svg className="tv tv--crossing" viewBox="0 0 40 64" style={{ overflow: "visible" }} aria-hidden="true" focusable="false">
      <Shades p={p} />
      <Ground />
      <FrontBody p={p} c={TRAVELER_COLORS} kind="tv" bag lantern />
      <SideView p={p} />
    </svg>
  );
}

/**
 * The traveler, with the little lamp already lit (RN-142: the light is given before anything is learned). `walker`
 * adds the profile and the back; which one shows, and whether the limbs move, comes from `data-face` and `data-walk` on
 * the parent (planet.css), set by the planet layer only while the traveler walks.
 */
export function TravelerArt({ walker = false }: { walker?: boolean }) {
  const p = useShadeId();
  return (
    <svg className="tv" width={walker ? 34 : 27} height={walker ? 54 : 42} viewBox="0 0 40 64" style={{ overflow: "visible" }}>
      <Shades p={p} />
      <Ground />
      <FrontBody p={p} c={TRAVELER_COLORS} kind="tv" bag lantern back={walker} />
      {walker ? <SideView p={p} /> : null}
    </svg>
  );
}

/** A person of the town in the shared adult body, for PersonReal (world/art/people-real.tsx). */
export function TownPerson({ p, jacket, pants, skin, hair, hairstyle, lantern, bag, pack = "#6b4a2b" }: { p: string; jacket: string; pants: string; skin: string; hair: string; hairstyle: 0 | 1 | 2; lantern: boolean; bag: boolean; pack?: string | undefined }) {
  return (
    <>
      <Shades p={p} />
      <Ground />
      <FrontBody p={p} c={{ jacket, pants, skin, hair, shoe: "#241a14", pack, shirt: "#ece6da" }} kind="pr" hairstyle={hairstyle} bag={bag} lantern={lantern} />
    </>
  );
}

/**
 * Look of each figure, the same as its Guia drawing (content/art/guides): Sócrates bald with a full grey beard and a
 * purple mantle; Pitágoras with white hair, a long white beard and a blue mantle. Any other figure gets a plain robe.
 */
interface Look {
  readonly robe: string;
  readonly band: string;
  readonly skin: string;
  readonly hair: string;
  readonly bald: boolean;
  readonly beard: "full" | "long";
}
const LOOKS: Record<string, Look> = {
  socrates: { robe: "#efe8dc", band: "#6b3e91", skin: "#bb8261", hair: "#d9d2c6", bald: true, beard: "full" },
  pitagoras: { robe: "#f1f3f9", band: "#2f45a3", skin: "#c98d62", hair: "#eef0f5", bald: false, beard: "long" },
};
const PLAIN = { filosofia: "#e6edfa", biblia: "#d9cfb8", judaica: "#d9cfb8" } as const;

/** Mark color of a figure on the small map. */
export function figureColor(id: string): string {
  return LOOKS[id]?.band ?? "#4a5570";
}

const ROBE = "M15.6 14.4 C17.4 13.6 22.6 13.6 24.4 14.4 C25.3 15 25.6 16.4 25.3 18.2 L24.9 25 C25.6 33 26.2 44 26.3 52 L26.6 60.2 C24.2 61 15.8 61 13.4 60.2 L13.7 52 C13.8 44 14.4 33 15.1 25 L14.7 18.2 C14.4 16.4 14.7 15 15.6 14.4 Z";
const ROBE_RIM = "M25.3 18.2 L24.9 25 C25.6 33 26.2 44 26.4 52 L26.6 60";
const MANTLE = "M21 13.8 L24.5 14.3 C25.4 14.9 25.7 16.4 25.4 18.4 L25 25 C25.6 31 26 37 26.1 44 L26.1 49.8 C22.6 51 17.4 51 13.9 49.6 L14.1 44 C14.3 37 14.7 31 15.1 26.8 C17.4 24.8 19.6 22.4 20.6 19.6 C21.2 17.6 21.3 15.6 21 13.8 Z";
const SLEEVE_F = "M14.7 14.6 C16 14.2 17 15.2 16.9 16.8 L16.5 22.2 C15.6 23 14.2 23.1 13.1 22.6 L13.2 16.8 C13.3 15.6 13.8 14.9 14.7 14.6 Z";
const FOREARM_F = "M13.4 22.2 L16.2 22.2 C16 25.6 15.9 28.6 15.8 31.4 L13.8 31.4 C13.6 28.6 13.4 25.6 13.4 22.2 Z";
const SANDAL_L = "M16.4 60 L19.2 60 C19.5 60.8 19.6 61.5 19.4 62 L15.8 62 C15.6 61.4 15.9 60.6 16.4 60 Z";
const BEARD = {
  full: "M16.9 9.2 C16.9 12 18 14.8 20 15.2 C22 14.8 23.1 12 23.1 9.2 C22.6 10.6 21.8 11.3 21 11.4 C20.7 11 20.4 10.9 20 10.9 C19.6 10.9 19.3 11 19 11.4 C18.2 11.3 17.4 10.6 16.9 9.2 Z",
  long: "M17 9.4 C17 12.4 18.2 15.6 20 16.6 C21.8 15.6 23 12.4 23 9.4 C22.5 10.7 21.8 11.3 21 11.4 C20.7 11 20.4 10.9 20 10.9 C19.6 10.9 19.3 11 19 11.4 C18.2 11.3 17.5 10.7 17 9.4 Z",
} as const;
const TUFT_L = "M16.7 10 C16.4 8.8 16.45 7.4 16.95 6.4 C17.4 7.1 17.65 7.9 17.75 8.7 C17.75 9.3 17.35 9.8 16.7 10 Z";
const SAGE_HAIR = "M16.6 10 C16.1 5.4 17.9 3.7 20 3.7 C22.1 3.7 23.9 5.4 23.4 10 C23.1 7.9 22.6 6.7 21.8 6.1 C20.6 6.7 19.3 6.6 18.2 6.1 C17.4 6.7 16.9 7.9 16.6 10 Z";
const SAGE_HAIR_BACK = "M16.5 8 C16 11 16.1 13.4 16.8 14.9 C18 15.4 19 15 20 15.2 C21 15 22 15.4 23.2 14.9 C23.9 13.4 24 11 23.5 8 Z";

/**
 * A figure walking the streets: a quiet, respectful portrait in a chiton with a mantle over the left shoulder, never a
 * caricature (I59). The same drawing, scaled up, stands beside the balloon when the figure speaks (planet-talk).
 */
export function FigureArt({ id, tradition }: { id: string; tradition: keyof typeof PLAIN }) {
  const p = useShadeId();
  const look = LOOKS[id] ?? { robe: PLAIN[tradition], band: "#4a5570", skin: "#d9a57e", hair: "#c9d0dc", bald: false, beard: "full" as const };
  return (
    <svg width="31" height="50" viewBox="0 0 40 64" style={{ overflow: "visible" }}>
      <Shades p={p} />
      <ellipse cx="20" cy="62" rx="9.5" ry="2.2" fill="#ffe9a8" opacity=".4" />
      <Ground wide={1.05} />
      {look.bald ? null : <path d={SAGE_HAIR_BACK} fill={look.hair} />}
      <Shape d={SANDAL_L} fill={look.skin} p={p} />
      <Shape d={mirror(SANDAL_L)} fill={look.skin} p={p} />
      <path d="M16 61 L19.4 61 M20.6 61 L24 61" stroke="#6b4a2b" strokeWidth=".35" />
      <path d="M15.8 61.9 L19.4 61.9 M20.6 61.9 L24.2 61.9" stroke="#4a3220" strokeWidth=".4" />
      <Shape d={ROBE} fill={look.robe} p={p} />
      <path d="M16.6 50 C16.4 54 16.2 57 16.3 60.4 M19 50.5 C19.1 54 19 57.5 19.2 60.8 M22.6 50.5 C22.8 54 23 57.5 23.2 60.7 M24.8 50 C25.2 54 25.4 57 25.5 60.4" stroke="#14203a" strokeWidth=".4" fill="none" opacity=".14" />
      <path d="M17.2 16 C17.6 19 18 21.6 18.4 23.6 M16 18 C16.2 21 16.4 23.4 16.6 25.4" stroke="#14203a" strokeWidth=".35" fill="none" opacity=".12" />
      <path d={`${ROBE_RIM} ${mirror(ROBE_RIM)}`} stroke="#fff4dc" strokeWidth=".35" fill="none" opacity=".45" />
      <Shape d={SLEEVE_F} fill={look.robe} p={p} />
      <Shape d={FOREARM_F} fill={look.skin} p={p} />
      <Shape d={HAND_L} fill={look.skin} p={p} />
      <path d="M13.2 22.5 C14.2 23 15.6 23 16.5 22.2" stroke="#14203a" strokeWidth=".3" fill="none" opacity=".18" />
      <Shape d={MANTLE} fill={look.band} p={p} />
      <path d="M24 16.2 C22.4 20.8 19.8 24.4 16.6 27.2 M24.9 19.5 C23.8 25 21 29.6 16 33.8 M25.4 26 C24.6 32 22.2 37 17.6 41.6 M25.8 35 C25.4 40 24 44.6 21.4 49.8 M15.3 36.4 C16 40.4 16.4 44.8 16.2 49.6 M19.4 41.6 C19.7 44.6 19.6 47.4 19 50.4" stroke="#0b1020" strokeWidth=".42" strokeLinecap="round" fill="none" opacity=".24" />
      <path d="M24.5 17.4 C23.2 21.8 20.6 25.4 17.4 28 M25.3 22.6 C24.2 27.8 21.6 32 17.4 35.6 M25.7 30.4 C25.2 35.8 23.4 40.6 20.2 44.6 M16.2 37.6 C16.9 41.4 17.3 45.4 17.2 49.8" stroke="#fff" strokeWidth=".4" strokeLinecap="round" fill="none" opacity=".14" />
      <path d="M13.9 49.6 C17.4 51 22.6 51 26.1 49.8" stroke="#fff4dc" strokeWidth=".55" fill="none" opacity=".4" />
      <path d="M21 13.8 C21.3 15.6 21.2 17.6 20.6 19.6 C19.6 22.4 17.4 24.8 15.1 26.8" stroke="#fff4dc" strokeWidth=".45" fill="none" opacity=".35" />
      <Shape d="M18.7 21.3 C18.9 20.6 19.8 20.3 20.6 20.6 L21.5 21 C21.9 21.3 21.9 21.9 21.6 22.3 L21.2 23.1 C20.8 23.6 20 23.7 19.4 23.3 C18.9 22.9 18.6 22.1 18.7 21.3 Z" fill={look.skin} p={p} />
      <path d="M18.9 21.9 C19.5 22.1 20.2 22 20.8 21.7 M19.1 22.6 C19.6 22.8 20.2 22.7 20.7 22.5" stroke="#5a3020" strokeWidth=".18" strokeLinecap="round" fill="none" opacity=".35" />
      <Shape d={NECK} fill={look.skin} p={p} dark={0.16} />
      <ellipse cx="16.75" cy="8.7" rx=".55" ry=".95" fill={look.skin} />
      <ellipse cx="23.25" cy="8.7" rx=".55" ry=".95" fill={look.skin} />
      <Shape d={HEAD} fill={look.skin} p={p} head />
      <path d="M18.1 7.5 C18.5 7.2 19.1 7.2 19.6 7.45 M20.4 7.45 C20.9 7.2 21.5 7.2 21.9 7.5" stroke={look.hair} strokeWidth=".45" strokeLinecap="round" fill="none" />
      <ellipse cx="18.85" cy="8.55" rx=".28" ry=".34" fill="#1c140f" />
      <ellipse cx="21.15" cy="8.55" rx=".28" ry=".34" fill="#1c140f" />
      <path d="M20.15 8.8 C20.5 9.6 20.7 10 20.25 10.25 C20 10.35 19.7 10.3 19.5 10.2" stroke="#5a3020" strokeWidth=".26" strokeLinecap="round" fill="none" opacity=".55" />
      <Shape d={BEARD[look.beard]} fill={look.hair} p={p} />
      <path d="M18.6 12.6 C18.9 13.4 19.3 14 19.6 14.4 M21.4 12.6 C21.1 13.4 20.7 14 20.4 14.4" stroke="#0b1020" strokeWidth=".25" fill="none" opacity=".12" />
      <path d="M19.4 11.75 C19.8 11.9 20.2 11.9 20.6 11.75" stroke="#6b4a3a" strokeWidth=".28" strokeLinecap="round" fill="none" opacity=".6" />
      {look.bald ? (
        <>
          <path d={`${TUFT_L} ${mirror(TUFT_L)}`} fill={look.hair} />
          <ellipse cx="21" cy="5.7" rx="1.3" ry=".7" fill="#fff" opacity=".22" />
        </>
      ) : (
        <>
          <path d={SAGE_HAIR} fill={look.hair} />
          <path d={SAGE_HAIR} fill={`url(#${p}h)`} opacity=".6" />
        </>
      )}
    </svg>
  );
}

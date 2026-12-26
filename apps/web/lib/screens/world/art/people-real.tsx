import { useId } from "react";
import { TownPerson } from "../../planet/planet-art";

/**
 * People of the town with adult proportions (12/12/2026; redrawn 23/12/2026 in the shared body of planet-art.tsx, about
 * 7½ heads tall, shaded with the light from the upper right): the traveler with the lamp already lit (RN-142), neighbors
 * walking, and the sage with robe and staff. Simple and respectful, never a caricature (I59). Decoration only.
 */
export interface PersonLook {
  readonly jacket: string;
  readonly pants: string;
  readonly skin: string;
  readonly hair: string;
  readonly hairstyle: 0 | 1 | 2;
  readonly lantern?: boolean;
  readonly bag?: boolean;
  /** Color of the backpack, when there is one. */
  readonly pack?: string;
}

export const TRAVELER: PersonLook = { jacket: "#2f45a3", pants: "#2a3446", skin: "#c99a74", hair: "#2a1c14", hairstyle: 0, lantern: true, bag: true, pack: "#1f5f3f" };
export const NEIGHBORS: readonly PersonLook[] = [
  { jacket: "#a9583e", pants: "#3a3a4a", skin: "#a87454", hair: "#2a1c14", hairstyle: 1 },
  { jacket: "#5a7a5a", pants: "#4a4038", skin: "#e0b894", hair: "#6a4a2a", hairstyle: 2, bag: true },
  { jacket: "#6b5a8a", pants: "#2e2e38", skin: "#8a5a40", hair: "#1a1210", hairstyle: 0 },
];

export function PersonReal({ look = TRAVELER, className, walking = false }: { look?: PersonLook; className?: string; walking?: boolean }) {
  const id = `pr${useId().replace(/[^A-Za-z0-9]/g, "")}`;
  const { jacket, pants, skin, hair, hairstyle, lantern = false, bag = false, pack } = look;
  // The shared adult body is drawn in a 40 × 64 box; the nested viewport fits it to this 70 × 180 frame (feet at the
  // bottom, centered), and its moving parts turn around joints given in that box (art.css, .world-person).
  return (
    <svg viewBox="0 0 70 180" className={`world-art world-person${walking ? " world-person--walk" : ""} ${className ?? ""}`} aria-hidden="true" focusable="false">
      <svg x="-21.25" y="0" width="112.5" height="180" viewBox="0 0 40 64" overflow="visible">
        <TownPerson p={id} jacket={jacket} pants={pants} skin={skin} hair={hair} hairstyle={hairstyle} lantern={lantern} bag={bag} pack={pack} />
      </svg>
    </svg>
  );
}

/** A sage of the town: robe with folds, shawl, white beard, a staff with a small light. The mouth moves while speaking. */
export function SageReal({ robe = "#2f6a52", className }: { robe?: string; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 110 200" className={`world-art ${className ?? ""}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}r`} x1="0" x2="1">
          <stop offset="0" stopColor="#3f7f63" />
          <stop offset=".55" stopColor={robe} />
          <stop offset="1" stopColor="#173d2e" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="197" rx="34" ry="5" fill="#000" opacity=".2" />
      <path d="M88 30L84 196" stroke="#6b4a2b" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="88" cy="26" r="16" fill="#ffcf6b" opacity=".28" />
      <circle cx="88" cy="26" r="6" fill="#ffe3a0" />
      <path d="M30 52Q50 44 70 52L82 194Q50 200 18 194Z" fill={`url(#${id}r)`} />
      <path d="M42 70Q40 130 36 192M58 70Q62 130 64 192M50 60Q50 130 50 194" stroke="#0f2e22" strokeOpacity=".3" strokeWidth="2" fill="none" />
      <path d="M30 52Q24 80 26 120Q40 112 46 96Q42 70 38 54Z" fill="#e6dcc6" />
      <path d="M44 100h14v4H44z" fill="#b08a4a" />
      <path d="M68 56Q82 66 86 92" stroke={robe} strokeWidth="13" strokeLinecap="round" fill="none" />
      <circle cx="86" cy="94" r="5.5" fill="#d9ab84" />
      <rect x="45" y="34" width="10" height="12" fill="#d9ab84" />
      <ellipse cx="50" cy="24" rx="13" ry="15" fill="#d9ab84" />
      <path d="M37 24Q37 6 50 6Q63 6 63 24Q60 14 50 14Q40 14 37 24Z" fill="#e8e8e8" />
      <path d="M38 28Q40 52 50 58Q60 52 62 28Q58 36 50 36Q42 36 38 28Z" fill="#ecedee" />
      <circle cx="45.5" cy="24" r="1.5" fill="#1a1a1a" />
      <circle cx="54.5" cy="24" r="1.5" fill="#1a1a1a" />
      <path d="M41 19q4-2.5 8 0M51 19q4-2.5 8 0" stroke="#bfc3c8" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <ellipse cx="50" cy="33" rx="3.5" ry="1.8" fill="#8a4a3a" className="world-mouth" />
    </svg>
  );
}

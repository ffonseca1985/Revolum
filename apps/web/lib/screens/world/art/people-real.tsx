import { useId } from "react";

/**
 * People of the town with adult proportions (12/12/2026): the traveler with the lamp already lit (RN-142), neighbors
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
}

export const TRAVELER: PersonLook = { jacket: "#2f45a3", pants: "#2a3446", skin: "#c99a74", hair: "#2a1c14", hairstyle: 0, lantern: true, bag: true };
export const NEIGHBORS: readonly PersonLook[] = [
  { jacket: "#a9583e", pants: "#3a3a4a", skin: "#a87454", hair: "#2a1c14", hairstyle: 1 },
  { jacket: "#5a7a5a", pants: "#4a4038", skin: "#e0b894", hair: "#6a4a2a", hairstyle: 2, bag: true },
  { jacket: "#6b5a8a", pants: "#2e2e38", skin: "#8a5a40", hair: "#1a1210", hairstyle: 0 },
];

export function PersonReal({ look = TRAVELER, className, walking = false }: { look?: PersonLook; className?: string; walking?: boolean }) {
  const id = useId().replace(/:/g, "");
  const { jacket, pants, skin, hair, hairstyle, lantern, bag } = look;
  return (
    <svg viewBox="0 0 70 180" className={`world-art world-person${walking ? " world-person--walk" : ""} ${className ?? ""}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}j`} x1="0" x2="1">
          <stop offset="0" stopColor={jacket} />
          <stop offset=".7" stopColor={jacket} />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </linearGradient>
      </defs>
      <ellipse cx="35" cy="177" rx="22" ry="4" fill="#000" opacity=".2" />
      {/* Legs and arms are separate groups, so they can swing when the person walks (art.css, .world-person--walk). */}
      <g className="pr-leg pr-leg--l">
        <path d="M24 96 L22 168 L31 168 L35 100 Z" fill={pants} />
        <path d="M19 168h13v6H17q-1-4 2-6Z" fill="#2a1f18" />
      </g>
      <g className="pr-leg pr-leg--r">
        <path d="M34 100 L37 168 L46 168 L45 96 Z" fill={pants} />
        <path d="M36 104 L37 168 L46 168 L45 96Z" fill="#000" opacity=".15" />
        <path d="M37 168h13q3 2 2 6H37Z" fill="#2a1f18" />
      </g>
      {bag ? <rect x="44" y="44" width="16" height="40" rx="6" fill="#6b4a2b" /> : null}
      <path d="M20 42Q35 36 50 42L52 100Q35 104 18 100Z" fill={`url(#${id}j)`} />
      <path d="M35 44V100" stroke="#000" strokeOpacity=".18" strokeWidth="1.4" />
      <path d="M28 42L35 56L42 42" fill="#e9e4da" />
      <g className="pr-arm pr-arm--l">
        <path d="M20 44Q12 60 14 92" stroke={jacket} strokeWidth="10" strokeLinecap="round" fill="none" />
        <circle cx="14" cy="94" r="4.5" fill={skin} />
      </g>
      <g className="pr-arm pr-arm--r">
        <path d="M50 44Q58 58 58 80" stroke={jacket} strokeWidth="10" strokeLinecap="round" fill="none" />
        <circle cx="58" cy="82" r="4.5" fill={skin} />
        {lantern ? (
          <g>
            <path d="M58 84v6" stroke="#3a3a3a" strokeWidth="1.5" />
            <circle cx="58" cy="100" r="14" fill="#ffcf6b" opacity=".3" />
            <rect x="52" y="90" width="12" height="16" rx="3" fill="#3a4a5a" />
            <rect x="54.5" y="92.5" width="7" height="11" rx="2" fill="#ffe3a0" />
          </g>
        ) : null}
      </g>
      <rect x="31" y="30" width="8" height="10" fill={skin} />
      <ellipse cx="35" cy="20" rx="11" ry="13" fill={skin} />
      {hairstyle === 0 ? <path d="M23 20Q22 5 35 5Q48 5 47 19Q44 11 36 11Q28 11 23 20Z" fill={hair} /> : null}
      {hairstyle === 1 ? <path d="M23 22Q20 4 35 4Q50 4 47 22L48 36Q44 26 44 16Q36 10 26 16Q26 26 22 36Z" fill={hair} /> : null}
      {hairstyle === 2 ? <path d="M24 16Q26 6 35 6Q45 6 46 16Q40 12 35 12Q29 12 24 16Z" fill={hair} /> : null}
      <circle cx="31" cy="21" r="1.3" fill="#1a1a1a" />
      <circle cx="39" cy="21" r="1.3" fill="#1a1a1a" />
      <path d="M32 27q3 1.6 6 0" stroke="#7a4a3a" strokeWidth="1.2" fill="none" strokeLinecap="round" />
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

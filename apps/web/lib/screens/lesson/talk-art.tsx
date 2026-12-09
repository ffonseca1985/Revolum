/**
 * The two who talk in a Day (A conversa viva, 09/12/2026): the Vizinho sábio and the person, as the traveler with the
 * lamp already lit (RN-142). Original drawings, decoration only (aria-hidden); the words stay in the balloons.
 */
export function SageArt() {
  return (
    <svg viewBox="0 0 220 330" className="talk-art talk-art--sage" aria-hidden="true" focusable="false">
      <ellipse cx="110" cy="324" rx="80" ry="10" fill="#000" opacity=".15" />
      <rect x="176" y="70" width="8" height="256" rx="4" fill="#7a5537" />
      <circle cx="180" cy="66" r="24" fill="#ffb547" opacity=".25" />
      <circle cx="180" cy="66" r="12" fill="#ffb547" opacity=".9" />
      <path d="M40 326C44 220 70 170 110 170s66 50 70 156Z" fill="#2f7a5a" />
      <path d="M110 170c-14 50-14 110-6 156h12c8-46 8-106-6-156Z" fill="#1f5f3f" />
      <path d="M150 210c20-10 28-30 30-40" stroke="#2f7a5a" strokeWidth="22" strokeLinecap="round" fill="none" />
      <circle cx="110" cy="118" r="46" fill="#e8bf98" />
      <path d="M66 118c0-38 20-54 44-54s44 16 44 54c-4-22-18-32-44-32s-40 10-44 32Z" fill="#e9edf3" />
      <path d="M70 130c4 46 22 66 40 66s36-20 40-66c-10 20-24 26-40 26s-30-6-40-26Z" fill="#e9edf3" />
      <circle cx="94" cy="118" r="4.5" fill="#14203a" />
      <circle cx="126" cy="118" r="4.5" fill="#14203a" />
      <path d="M88 106q6-5 12 0M120 106q6-5 12 0" stroke="#b9c0cc" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="110" cy="146" rx="9" ry="5" fill="#7a3b2a" className="talk-art__mouth" />
    </svg>
  );
}

export function YouArt() {
  return (
    <svg viewBox="0 0 170 290" className="talk-art talk-art--you" aria-hidden="true" focusable="false">
      <ellipse cx="85" cy="284" rx="60" ry="9" fill="#000" opacity=".15" />
      <rect x="58" y="200" width="18" height="84" rx="9" fill="#14203a" />
      <rect x="94" y="200" width="18" height="84" rx="9" fill="#14203a" />
      <rect x="36" y="110" width="98" height="110" rx="40" fill="#2f45a3" />
      <path d="M134 140c16 10 18 30 16 44" stroke="#2f45a3" strokeWidth="20" strokeLinecap="round" fill="none" />
      <circle cx="152" cy="190" r="28" fill="#ffb547" opacity=".3" />
      <rect x="142" y="178" width="20" height="26" rx="6" fill="#3a4a6a" />
      <rect x="146" y="182" width="12" height="18" rx="4" fill="#ffe9a8" />
      <circle cx="85" cy="70" r="44" fill="#e2b48a" />
      <path d="M41 66c3-36 25-46 47-46 24 0 40 14 42 42-14-16-30-18-46-12-14 6-28 8-43 16Z" fill="#14203a" />
      <circle cx="70" cy="76" r="4.5" fill="#14203a" />
      <circle cx="100" cy="76" r="4.5" fill="#14203a" />
      <path d="M74 94q11 8 22 0" stroke="#7a3b2a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** The sentence appears word by word (CSS only; with Modo calmo the words are simply there). */
export function SpokenWords({ text, start = 0.5, step = 0.06 }: { text: string; start?: number; step?: number }) {
  const parts = text.split(/(\s+)/);
  let i = 0;
  return (
    <>
      {parts.map((part, k) =>
        /^\s+$/.test(part) ? (
          part
        ) : (
          <span key={k} className="talk-word" style={{ animationDelay: `${(start + step * i++).toFixed(2)}s` }}>
            {part}
          </span>
        ),
      )}
    </>
  );
}

/** Seconds until the person's turn: after the last word, a short pause. */
export const yourTurnAt = (text: string, start = 0.5, step = 0.06) => start + step * text.split(/\s+/).filter(Boolean).length + 0.5;

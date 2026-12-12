import { PersonReal, SageReal } from "../world/art/people-real";
import "../world/art/art.css";

/**
 * The two who talk in a Day (A conversa viva, 09/12/2026): the Vizinho sábio and the person, as the traveler with the
 * lamp already lit (RN-142). Original drawings, decoration only (aria-hidden); the words stay in the balloons.
 */
export function SageArt() {
  return <SageReal className="talk-art talk-art--sage" />;
}

export function YouArt() {
  return <PersonReal className="talk-art talk-art--you" />;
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

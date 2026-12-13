"use client";

import type { PackWord } from "@evolum/content/domain";
import { Button } from "@evolum/ui/button";
import { MestreTalk, type MestreLine } from "./mestre-talk";

const cite = (v: { reference: { display: string }; adapted: boolean }) => `${v.reference.display}${v.adapted ? " (adaptado)" : ""}`;

/**
 * Palavra do Mestre (F-20): after the lesson, the Mestre shows what the Bible commands, a person of the Bible who
 * obeyed or not and what followed, and why you act this way. Outside the game (I44): nothing is counted or unlocked.
 */
export function WordTalk({ word, onDone }: { word: PackWord; onDone: () => void }) {
  const lines: MestreLine[] = [
    { text: "Você aprendeu. Agora veja o que a Bíblia manda sobre isso." },
    ...word.commands.map((c): MestreLine => ({ text: c.text, cite: cite(c), tone: "lei" })),
    { text: `Olhe ${word.person.name}. ${word.person.text}`, cite: word.person.reference.display, tone: "historia" },
    ...(word.person.verse ? [{ text: word.person.verse.text, cite: cite(word.person.verse), tone: "historia" } as MestreLine] : []),
    ...(word.sages ? [{ text: word.sages.text, cite: word.sages.source, tone: "sabios" } as MestreLine] : []),
    { text: word.why },
  ];
  if (word.promise_disclaimer) lines.splice(lines.length - 1, 0, { text: "A Bíblia narra o que aconteceu com eles. Não é promessa de que vai acontecer igual com você." });
  return (
    <MestreTalk lines={lines} label="A Palavra do Mestre">
      <Button fullWidth onClick={onDone}>
        Entendi. Vou obedecer
      </Button>
      {/* Proposta 10: every reading can be skipped without loss; F-20 keeps it in every Day (decisão [F] em aberto). */}
      <Button variant="secondary" fullWidth onClick={onDone}>
        Pular a leitura
      </Button>
    </MestreTalk>
  );
}

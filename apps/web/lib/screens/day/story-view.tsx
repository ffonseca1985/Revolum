"use client";

import type { PackOptionalBlock, PackReference } from "@evolum/content/domain";
import { Button } from "@evolum/ui/button";
import { Card } from "@evolum/ui/card";
import { useState } from "react";
import { ItemView } from "../lesson/item-view";
import { toPlayable, type AuthoredPackItem } from "../lesson/playable";

interface StoryBlock {
  readonly kind: "story";
  readonly title: string;
  readonly context: string;
  readonly retold_text: string;
  readonly key_verse: { readonly text: string; readonly adapted: boolean; readonly reference: PackReference };
  readonly turn: string;
  readonly comprehension: AuthoredPackItem[];
  readonly reflection?: { readonly question: string };
  readonly bridge?: string;
  readonly promise_disclaimer: boolean;
  readonly references: PackReference[];
}

export function isStory(block: PackOptionalBlock | null): block is PackOptionalBlock & StoryBlock {
  return block?.kind === "story";
}

/**
 * História of the collection "Gente que voltou" (RF-17), as the optional block of a Day. Faith is always visible and
 * always optional (F-05, RF-19): "Pular" sits on top with the same prominence as "Continuar". Opening, reading or
 * skipping records nothing and sends nothing (I7, I11). The comprehension is graded here and kept nowhere (CA2); the
 * reflection is a question to think about, with no field to save (CA3).
 */
export function StoryView({ story, onDone }: { story: StoryBlock; onDone: () => void }) {
  const [bible, setBible] = useState(false);
  const [question, setQuestion] = useState(0);
  const items = story.comprehension.map((item) => toPlayable({ ...item, competency: null, assessment_role: "none" }, "story", item.slot, "core"));
  const current = items[question];

  return (
    <article className="story-read flex flex-col gap-5">
      <p className="story-read__kicker world-kicker">Opcional · Gente que voltou</p>
      <h2 className="story-read__title">{story.title}</h2>
      <div className="story-read__choose grid grid-cols-2 gap-3">
        <Button variant="secondary" onClick={onDone}>
          Pular
        </Button>
        <Button variant="secondary" onClick={() => document.getElementById("story-text")?.scrollIntoView()}>
          Continuar
        </Button>
      </div>

      <p className="story-read__lead">{story.context}</p>
      <section id="story-text" className="story-read__part flex flex-col gap-3">
        <h3 className="story-read__head">O texto</h3>
        <p className="story-read__body whitespace-pre-line">{story.retold_text.trim()}</p>
        <blockquote className="story-read__verse">
          “{story.key_verse.text}”
          <footer className="story-read__cite">
            {story.key_verse.reference.display}
            {story.key_verse.adapted ? " (adaptado)" : ""}
          </footer>
        </blockquote>
        <Button variant="quiet" className="story-read__bible" onClick={() => setBible(!bible)} aria-expanded={bible}>
          Ler na sua Bíblia
        </Button>
        {bible ? (
          <ul className="story-read__refs flex flex-col gap-1">
            {story.references.map((reference) => (
              <li key={reference.display}>{reference.display}</li>
            ))}
          </ul>
        ) : null}
        {story.promise_disclaimer ? <p className="story-read__note">O texto narra o que aconteceu. Não é promessa de resultado.</p> : null}
      </section>

      <section className="story-read__part flex flex-col gap-3">
        <h3 className="story-read__head">A virada</h3>
        <p className="story-read__body">{story.turn}</p>
      </section>

      {current && current.kind !== "discernment" ? (
        <Card title="Entendi a história?" headingLevel={3}>
          <ItemView key={current.slot} item={current} answered={false} onNext={() => setQuestion(question + 1)} />
        </Card>
      ) : null}

      {story.reflection ? (
        <Card title="Para pensar" headingLevel={3}>
          <p className="story-read__body">{story.reflection.question}</p>
        </Card>
      ) : null}
      {story.bridge ? <p className="story-read__lead">{story.bridge}</p> : null}
      <Button fullWidth className="story-read__end" onClick={onDone}>
        Continuar
      </Button>
    </article>
  );
}

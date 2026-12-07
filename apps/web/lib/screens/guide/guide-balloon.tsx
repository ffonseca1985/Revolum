"use client";

import type { GuidePack, PackGuideLine } from "@evolum/content/domain";
import { useId, useState } from "react";
import { Listen } from "../../speech/listen";
import "./guide.css";

/**
 * Guia components (RF-46, I42). Never imported by the I43 screens: help, check-in, practice, the Story, forgiveness,
 * the Sefirot map and the tree origin (§8.5 rule 12, dependency-cruiser `guide-out-of-sensitive`). Every root carries
 * `data-guide`, so a render test can prove that no Guia is on those screens.
 */

/** Mark of the Guia: the initial in a ring of light. Not a portrait: the drawings come in J12 (poses). */
function GuideMark({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="guide-mark">
      {name.slice(0, 1)}
    </span>
  );
}

/**
 * One line in a balloon with the Guia's name. `imagined` shows the label "fala imaginada"; `source` shows the text in
 * quotation marks and the reference under it; `biographical` shows the plain text (I42). "Ouvir" reads it with the
 * phone's voice only after a tap, named "leitura do celular" (RF-46 CA3).
 */
export function GuideBalloon({ name, line }: { name: string; line: PackGuideLine }) {
  const source = line.speech_kind === "source";
  return (
    <figure className="guide-balloon" data-guide={line.guide} data-speech={line.speech_kind}>
      <figcaption className="guide-balloon__who">
        <GuideMark name={name} />
        <span className="text-lg font-semibold">{name}</span>
        {line.speech_kind === "imagined" ? <span className="guide-balloon__seal">fala imaginada</span> : null}
      </figcaption>
      <div className="guide-balloon__body">
        <p className="text-xl leading-relaxed">{source ? `“${line.text}”` : line.text}</p>
        {source && line.reference ? <p className="guide-balloon__ref">{line.reference}</p> : null}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Listen text={line.text} />
        <span className="text-base text-muted">leitura do celular</span>
      </div>
    </figure>
  );
}

/**
 * "Quem é este guia?" (RF-46): whether the person existed, when, and that the drawing and the imagined lines are
 * Evolum's. Opens by itself on the Guia's first Day in the Trilha; otherwise one tap away. Nothing is saved.
 */
export function GuideIntro({ guide, open: initiallyOpen }: { guide: GuidePack; open: boolean }) {
  const [open, setOpen] = useState(initiallyOpen);
  const panel = useId();
  return (
    <section className="guide-intro" data-guide={guide.code}>
      <button type="button" className="guide-intro__toggle" aria-expanded={open} aria-controls={panel} onClick={() => setOpen(!open)}>
        <GuideMark name={guide.name} />
        Quem é este guia?
      </button>
      {open ? (
        <div id={panel} className="guide-intro__panel">
          <p className="text-lg font-semibold">{guide.name}</p>
          <p className="text-base text-muted">{`${guide.existed ? "Existiu de verdade" : "Personagem inventada pelo Evolum"} · ${guide.period}`}</p>
          <p className="text-lg leading-relaxed">{guide.intro}</p>
        </div>
      ) : null}
    </section>
  );
}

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

/** The drawing of a Guia pose (J7b): object URL of the art and its alt text in Portuguese. */
export interface Portrait {
  readonly src: string;
  readonly alt: string;
}

/**
 * The Guia's portrait in a ring of light, or its initial while the drawing is not on the device. Next to the name it is
 * decorative (`alt=""`); `large` (in "Quem é este guia?") carries the pose's alt text. It breathes once, slowly, by
 * CSS (transform and opacity); Modo calmo and reduced motion stop it (tokens.css).
 */
function GuideMark({ name, portrait, large = false }: { name: string; portrait: Portrait | null; large?: boolean }) {
  const className = large ? "guide-mark guide-mark--large" : "guide-mark";
  if (!portrait) {
    return (
      <span aria-hidden="true" className={className}>
        {name.slice(0, 1)}
      </span>
    );
  }
  return (
    <span className={`${className} guide-mark--art`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- an object URL from the device's cache, nothing to optimize */}
      <img src={portrait.src} alt={large ? portrait.alt : ""} width={120} height={120} />
    </span>
  );
}

/**
 * One line in a balloon with the Guia's name. `imagined` shows the label "fala imaginada"; `source` shows the text in
 * quotation marks and the reference under it; `biographical` shows the plain text (I42). "Ouvir" reads it with the
 * phone's voice only after a tap, named "leitura do celular" (RF-46 CA3).
 */
export function GuideBalloon({ name, portrait = null, line, index = 0 }: { name: string; portrait?: Portrait | null; line: PackGuideLine; index?: number }) {
  const source = line.speech_kind === "source";
  return (
    <figure className="guide-balloon" data-guide={line.guide} data-speech={line.speech_kind} style={{ ["--i" as string]: index }}>
      <figcaption className="guide-balloon__who">
        <GuideMark name={name} portrait={portrait} />
        <span className="text-lg font-semibold">{name}</span>
        {line.speech_kind === "imagined" ? <span className="guide-balloon__seal">fala imaginada</span> : null}
      </figcaption>
      <div className="guide-balloon__body">
        <p className="guide-balloon__text">{source ? `“${line.text}”` : line.text}</p>
        {source && line.reference ? <p className="guide-balloon__ref">{line.reference}</p> : null}
        <div className="guide-balloon__listen">
          <Listen text={line.text} />
          <span className="guide-balloon__hint">leitura do celular</span>
        </div>
      </div>
    </figure>
  );
}

/**
 * "Quem é este guia?" (RF-46): whether the person existed, when, and that the drawing and the imagined lines are
 * Evolum's. Opens by itself on the Guia's first Day in the Trilha; otherwise one tap away. Nothing is saved.
 */
export function GuideIntro({ guide, portrait = null, open: initiallyOpen }: { guide: GuidePack; portrait?: Portrait | null; open: boolean }) {
  const [open, setOpen] = useState(initiallyOpen);
  const panel = useId();
  return (
    <section className="guide-intro" data-guide={guide.code}>
      <button type="button" className="guide-intro__toggle" aria-expanded={open} aria-controls={panel} onClick={() => setOpen(!open)}>
        <GuideMark name={guide.name} portrait={portrait} />
        Quem é este guia?
      </button>
      {open ? (
        <div id={panel} className="guide-intro__panel">
          {portrait ? <GuideMark name={guide.name} portrait={portrait} large /> : null}
          <p className="text-lg font-semibold">{guide.name}</p>
          <p className="text-base text-muted">{`${guide.existed ? "Existiu de verdade" : "Personagem inventada pelo Evolum"} · ${guide.period}`}</p>
          <p className="text-lg leading-relaxed">{guide.intro}</p>
        </div>
      ) : null}
    </section>
  );
}

import type { ReactNode } from "react";

export interface CardProps {
  title?: string;
  /** Heading level of the title. Defaults to 2: pages own the single h1. */
  headingLevel?: 2 | 3;
  children?: ReactNode;
  className?: string;
}

export function Card({ title, headingLevel = 2, children, className }: CardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <section className={`flex flex-col gap-3 rounded-2xl border border-line/40 bg-surface p-5${className ? ` ${className}` : ""}`}>
      {title ? <Heading className="text-xl font-semibold leading-snug">{title}</Heading> : null}
      {children}
    </section>
  );
}

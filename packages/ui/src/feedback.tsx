import type { ReactNode } from "react";

export type FeedbackKind = "correct" | "incorrect" | "info";

const STYLES: Record<FeedbackKind, { box: string; icon: string }> = {
  correct: { box: "border-success bg-success-soft", icon: "✓" },
  incorrect: { box: "border-attention bg-attention-soft", icon: "→" },
  info: { box: "border-line bg-surface", icon: "i" },
};

export interface FeedbackProps {
  kind: FeedbackKind;
  title: string;
  children?: ReactNode;
}

/**
 * Answer feedback, announced politely (`role="status"`). The title says the result in words,
 * so color is never the only signal. A wrong answer uses a calm tone, not red.
 */
export function Feedback({ kind, title, children }: FeedbackProps) {
  const style = STYLES[kind];
  return (
    <div role="status" className={`flex gap-3 rounded-xl border-2 p-4 ${style.box}`}>
      <span aria-hidden="true" className="text-xl font-bold">
        {style.icon}
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-lg font-semibold">{title}</p>
        {children ? <div className="text-lg">{children}</div> : null}
      </div>
    </div>
  );
}

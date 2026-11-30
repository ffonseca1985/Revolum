import type { ReactNode } from "react";

export interface StatusMessageProps {
  title: string;
  children?: ReactNode;
}

/** Title and supporting text of a status screen. The title is the page's only h1. */
export function StatusMessage({ title, children }: StatusMessageProps) {
  return (
    <div className="flex flex-col gap-4 text-center">
      <h1 className="text-3xl font-semibold leading-tight">{title}</h1>
      {children ? <div className="text-lg leading-relaxed">{children}</div> : null}
    </div>
  );
}

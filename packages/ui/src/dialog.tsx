"use client";

import { useId, type ReactNode } from "react";
import { Modal } from "./modal.tsx";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Label of the close button. */
  closeLabel?: string;
  children?: ReactNode;
}

/** Small centered modal with a title and a close button. */
export function Dialog({ open, onClose, title, closeLabel = "Fechar", children }: DialogProps) {
  const titleId = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="m-auto w-[min(100%-2rem,32rem)] rounded-2xl bg-surface p-0 text-ink backdrop:bg-ink/60"
    >
      <div className="flex flex-col gap-4 p-5">
        <h2 id={titleId} className="text-xl font-semibold">
          {title}
        </h2>
        {children}
        <button
          type="button"
          onClick={onClose}
          className="min-h-touch self-end rounded-xl border-2 border-primary px-5 py-2 text-lg font-semibold text-primary hover:bg-primary-soft"
        >
          {closeLabel}
        </button>
      </div>
    </Modal>
  );
}

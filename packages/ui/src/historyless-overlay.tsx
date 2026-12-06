"use client";

import { useId, type ReactNode } from "react";
import { Modal } from "./modal.tsx";

export interface HistorylessOverlayProps {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel?: string;
  /** Content above the title (for example "Sair agora"), so it is the first thing reached. */
  actions?: ReactNode;
  children?: ReactNode;
}

/**
 * Full-screen overlay that is a screen state, not a route: opening it does not change the URL,
 * the query string, the fragment or the history length (RF-23 CA5, §8.6 item 2). Back therefore
 * never finds it after the page is left (RF-25).
 */
export function HistorylessOverlay({ open, onClose, title, closeLabel = "Fechar", actions, children }: HistorylessOverlayProps) {
  const titleId = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-canvas p-0 text-ink"
    >
      <div className="mx-auto flex min-h-full max-w-xl flex-col gap-5 px-5 pt-4 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {actions}
          <button
            type="button"
            onClick={onClose}
            className="min-h-touch rounded-xl border-2 border-primary bg-surface px-5 py-2 text-lg font-semibold text-primary hover:bg-primary-soft"
          >
            {closeLabel}
          </button>
        </div>
        <h2 id={titleId} className="text-2xl font-semibold leading-tight">
          {title}
        </h2>
        {children}
      </div>
    </Modal>
  );
}

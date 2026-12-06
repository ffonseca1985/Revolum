"use client";

import { useEffect, useRef, type ReactNode } from "react";

export interface ModalProps {
  open: boolean;
  /** Called when the person closes the modal (close button, Esc, Android back gesture). */
  onClose: () => void;
  /** Id of the element that names the modal (its heading). */
  labelledBy: string;
  className: string;
  children: ReactNode;
}

/**
 * Native modal `<dialog>`: the browser traps focus, makes the page behind inert, closes on Esc and,
 * on Chrome for Android, on the back gesture. It never touches the URL or the history (§8.6 item 2).
 * Children render only while open, so a closed modal leaves nothing in the DOM.
 */
export function Modal({ open, onClose, labelledBy, className, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      className={className}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (open) onClose();
      }}
    >
      {open ? children : null}
    </dialog>
  );
}

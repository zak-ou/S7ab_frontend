"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Button } from "./Button";

type ModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export function Modal({ open, title, onClose, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const element = dialog.current;
    if (!element || element.open === open) return;

    if (open) element.showModal();
    else element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => { if (open && !dialog.current?.open) onClose(); }}
      className="m-auto max-h-[90dvh] w-11/12 max-w-lg overflow-y-auto rounded-panel border border-border bg-white p-6 text-stone-900 shadow-xl backdrop:bg-stone-950/60"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <h2 id={titleId} className="text-xl font-semibold">{title}</h2>
        <Button variant="outline" onClick={onClose}>Fermer</Button>
      </div>
      {children}
    </dialog>
  );
}

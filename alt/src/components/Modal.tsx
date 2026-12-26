"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { lockScroll } from "@/components/SmoothScroll";

/** Native modal dialog: the browser makes the page inert and handles Escape. */
export default function Modal({ open, onClose, className, labelledBy, children }: {
  open: boolean; onClose: () => void; className: string; labelledBy: string; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      opener.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
      if (opener.current?.isConnected) opener.current.focus();
    }
  }, [open]);

  useEffect(() => (open ? lockScroll() : undefined), [open]);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-labelledby={labelledBy}
      data-lenis-prevent
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClose={() => { if (open) onClose(); }}
      onMouseDown={(e) => { if (e.target === ref.current) onClose(); }}
    >
      {children}
    </dialog>
  );
}

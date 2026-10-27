import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";
import { BookingForm } from "./BookingForm";

const KEY = "ls-booking-popup-seen";
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function BookingPopup() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (path === "/book" || sessionStorage.getItem(KEY)) return;
    const t = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem(KEY, "1");
    }, 8000);
    return () => clearTimeout(t);
  }, [path]);

  useEffect(() => {
    if (path === "/book") setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); return; }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0]!, last = items[items.length - 1]!;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 backdrop-blur-sm sm:items-center sm:p-4" onClick={() => setOpen(false)}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        aria-describedby="popup-desc"
        onClick={(e) => e.stopPropagation()}
        className="animate-pop-in flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-background shadow-lift sm:max-w-xl sm:rounded-3xl md:max-w-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b px-4 pb-3 pt-4 sm:px-6 sm:pt-5">
          <div className="min-w-0">
            <h2 id="popup-title" className="text-xl font-extrabold sm:text-2xl">Book care at home</h2>
            <p id="popup-desc" className="mt-1 text-sm text-muted-foreground">Share a few details — our team will contact you to confirm availability.</p>
          </div>
          <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Close booking form" className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-foreground hover:bg-muted">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-4 py-4 sm:px-6">
          <BookingForm />
        </div>
        <div className="border-t px-4 py-3 sm:px-6">
          <button type="button" onClick={() => setOpen(false)} className="min-h-11 w-full rounded-full border px-5 text-sm font-semibold hover:bg-secondary">
            No thanks, close
          </button>
        </div>
      </div>
    </div>
  );
}

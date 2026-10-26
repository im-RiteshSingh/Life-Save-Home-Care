import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";
import { BookingForm } from "./BookingForm";

const KEY = "ls-booking-popup-seen";

export function BookingPopup() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (path === "/book" || sessionStorage.getItem(KEY)) return;
    const t = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem(KEY, "1");
    }, 8000);
    return () => clearTimeout(t);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/60 p-3 backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div role="dialog" aria-modal="true" aria-labelledby="popup-title" onClick={(e) => e.stopPropagation()} className="animate-pop-in relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-background p-4 shadow-lift sm:p-6">
        <button type="button" onClick={() => setOpen(false)} aria-label="Close booking form" className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-secondary text-foreground hover:bg-muted">
          <X className="size-5" aria-hidden="true" />
        </button>
        <h2 id="popup-title" className="pr-12 text-2xl font-extrabold">Book care at home</h2>
        <p className="mb-4 mt-1 text-sm text-muted-foreground">Share a few details — our team will contact you to confirm availability.</p>
        <BookingForm />
      </div>
    </div>
  );
}

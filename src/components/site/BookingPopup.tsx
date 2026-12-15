
import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { X, CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { waLink } from "@/lib/site";
import { supabase } from "@/lib/supabase";
import type { FormEvent } from "react";

const KEY = "ls-booking-popup-seen";
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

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
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }

      if (e.key !== "Tab" || !dialogRef.current) return;

      const items = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      ).filter((el) => el.offsetParent !== null);

      if (!items.length) return;

      const first = items[0]!;
      const last = items[items.length - 1]!;

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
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
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={() => setOpen(false)}
    >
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
            <h2 id="popup-title" className="text-xl font-extrabold sm:text-2xl">
              Book care at home
            </h2>
            <p
              id="popup-desc"
              className="mt-1 text-sm text-muted-foreground"
            >
              Share a few details — our team will contact you to confirm
              availability.
            </p>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close booking form"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-foreground hover:bg-muted"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain px-4 py-4 sm:px-6">
          <QuickForm />
        </div>

        <div className="border-t px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="min-h-11 w-full rounded-full border px-5 text-sm font-semibold hover:bg-secondary"
          >
            No thanks, close
          </button>
        </div>
      </div>
    </div>
  );
}

const field =
  "mt-1.5 block min-h-12 w-full rounded-xl border border-input bg-card px-4 text-base focus:border-primary";

function QuickForm() {
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

 async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (saving) return;

    const form = e.currentTarget;

    const d = Object.fromEntries(
      new FormData(form)
    ) as Record<string, string>;

   const phone = (d["phone"] ?? "").replace(/[\s-]/g, "");
  const name = (d["name"] ?? "").trim();
  const city = (d["city"] ?? "").trim();
  const service = d["service"] ?? "";

    if (!service) {
      setError("Please choose a service");
      return;
    }

    if (name.length < 2) {
      setError("Please enter your name");
      return;
    }

    if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }

    if (city.length < 2) {
      setError("Please enter your city");
      return;
    }

    setError("");

    const message = [
      "Hello Life Save Home Care, I would like to book a service.",
      `Service: ${service}`,
      `Name: ${name}`,
      `Mobile: ${phone}`,
      `City: ${city}`,
    ].join("\n");

    // Open a blank tab during the user's click so the browser
    // does not block WhatsApp after the database request.
    const whatsappWindow = window.open("about:blank", "_blank");

    setSaving(true);

    try {
      const { error: insertError } = await supabase
        .from("customer_enquiries")
        .insert({
          name,
          phone,
          email: null,
          service,
          source: "Booking Popup",
          page_url: window.location.href,
        });

      if (insertError) throw insertError;

      setDone(true);

      if (whatsappWindow) {
        whatsappWindow.location.href = waLink(message);
      }
    } catch (err) {
      whatsappWindow?.close();

      console.error("Could not save booking popup enquiry:", err);

      setError(
        "We could not save your enquiry. Please try again or contact us directly by phone or WhatsApp."
      );
    } finally {
      setSaving(false);
    }
  }

  if (done) {
    return (
      <div
        role="status"
        className="rounded-2xl border bg-teal-soft p-6 text-center sm:p-8"
      >
        <CheckCircle2
          className="mx-auto size-12 text-teal"
          aria-hidden="true"
        />

        <h3 className="mt-4 text-xl font-bold">
          Thank you! Your enquiry has been submitted successfully.
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">
          Our team will contact you shortly. We have recorded your enquiry.
          Please press Send in WhatsApp to share your details with our team.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="q-service" className="text-sm font-semibold">
          Required service
        </label>

        <select
          id="q-service"
          name="service"
          defaultValue=""
          className={field}
        >
          <option value="" disabled>
            Choose a service
          </option>

          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="q-name" className="text-sm font-semibold">
          Name
        </label>

        <input
          id="q-name"
          name="name"
          autoComplete="name"
          className={field}
        />
      </div>

      <div>
        <label htmlFor="q-phone" className="text-sm font-semibold">
          Mobile number
        </label>

        <input
          id="q-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className={field}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="q-city" className="text-sm font-semibold">
          Your city
        </label>

        <input
          id="q-city"
          name="city"
          autoComplete="address-level2"
          className={field}
        />
      </div>

      {error && (
        <p
          role="alert"
          className="text-sm font-medium text-destructive sm:col-span-2"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="min-h-12 rounded-full bg-primary px-6 font-bold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
      >
        {saving ? "Saving your enquiry..." : "Send on WhatsApp"}
      </button>
    </form>
  );
}


import { useState } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { waLink } from "@/lib/site";
import { CallButton, WhatsAppButton } from "./Cta";
import { trackEvent } from "@/lib/analytics";
import { supabase } from "@/lib/supabase";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().trim().email("Enter a valid email").max(120).or(z.literal("")),
  patientName: z.string().trim().max(80),
  patientAge: z.string().trim().regex(/^\d{0,3}$/, "Age must be a number"),
  service: z.string().min(1, "Please choose a service"),
  condition: z.string().trim().max(300),
  address: z.string().trim().min(3, "Please enter the address / pickup location").max(250),
  destination: z.string().trim().max(250),
  ambulanceType: z.string().max(60),
  currentHospital: z.string().trim().max(120),
  receivingHospital: z.string().trim().max(120),
  date: z.string().max(20),
  time: z.string().max(20),
  message: z.string().trim().max(600),
  consent: z.literal("on", {
    errorMap: () => ({ message: "Please accept to continue" }),
  }),
});

function F({
  name,
  l,
  children,
  full,
  errors,
}: {
  name: string;
  l: string;
  children: React.ReactNode;
  full?: boolean;
  errors: Record<string, string>;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={`f-${name}`} className="text-sm font-semibold">
        {l}
      </label>
      {children}
      {errors[name] && (
        <p id={`e-${name}`} className="mt-1 text-sm font-medium text-destructive">
          {errors[name]}
        </p>
      )}
    </div>
  );
}

const field =
  "mt-1.5 block min-h-12 w-full rounded-xl border border-input bg-card px-4 text-base focus:border-primary";

export function BookingForm({
  defaultService = "",
}: {
  defaultService?: string;
}) {
  const [service, setService] = useState(defaultService);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const isAmb = service.includes("ambulance");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (saving) return;

    const data = Object.fromEntries(
      new FormData(e.currentTarget)
    ) as Record<string, string>;

    const parsed = schema.safeParse({
      destination: "",
      ambulanceType: "",
      currentHospital: "",
      receivingHospital: "",
      ...data,
    });

    if (!parsed.success) {
      const errs: Record<string, string> = {};

      parsed.error.issues.forEach((i) => {
        errs[String(i.path[0])] = i.message;
      });

      setErrors(errs);
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }

    setErrors({});
    setSubmissionError("");

    const d = parsed.data;

    const svc =
      services.find((s) => s.slug === d.service)?.name ?? d.service;

    const lines = [
      "Hello Life Save Home Care, I would like to book a service.",
      `Service: ${svc}`,
      `Name: ${d.name}`,
      `Mobile: ${d.phone}`,
      d.email && `Email: ${d.email}`,
      d.patientName &&
        `Patient: ${d.patientName}${d.patientAge ? `, ${d.patientAge} yrs` : ""}`,
      d.condition && `Condition: ${d.condition}`,
      `${isAmb ? "Pickup" : "Address"}: ${d.address}`,
      d.destination && `Destination: ${d.destination}`,
      d.ambulanceType && `Ambulance type: ${d.ambulanceType}`,
      d.currentHospital && `Current hospital: ${d.currentHospital}`,
      d.receivingHospital && `Receiving hospital: ${d.receivingHospital}`,
      (d.date || d.time) && `Preferred: ${d.date} ${d.time}`.trim(),
      d.message && `Note: ${d.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    // Open a tab during the user's click so the browser
    // does not block WhatsApp after the database request.
    const whatsappWindow = window.open("about:blank", "_blank");

    setSaving(true);

    try {
      const { error } = await supabase
        .from("customer_enquiries")
        .insert({
          name: d.name,
          phone: d.phone,
          email: d.email || null,
          service: d.service,
        });

      if (error) throw error;

      trackEvent("generate_lead", {
        form_name: "booking_form",
        service: d.service,
        service_category: isAmb ? "ambulance" : "home_care",
      });

      trackEvent("whatsapp_click", {
        source: "booking_form",
      });

      setDone(lines);

      if (whatsappWindow) {
        whatsappWindow.location.href = waLink(lines);
      }
    } catch (error) {
      whatsappWindow?.close();

      console.error("Could not save customer enquiry:", error);

      setSubmissionError(
        "We could not save your request. Please check your internet connection and try again, or contact us directly by phone or WhatsApp."
      );
    } finally {
      setSaving(false);
    }
  }

  if (done) {
    return (
      <div role="status" className="rounded-2xl border bg-teal-soft p-8 text-center">
        <CheckCircle2
          className="mx-auto size-12 text-teal"
          aria-hidden="true"
        />
        <h2 className="mt-4 text-2xl font-bold">
          Your request has been saved
        </h2>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          Your enquiry has been recorded. We opened WhatsApp with your details
          — please press <strong>Send</strong> there so our team receives it.
          You can also call us directly. Our team will contact you to confirm
          availability.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <WhatsAppButton message={done} label="Send on WhatsApp" />
          <CallButton />
        </div>
        <button
          type="button"
          onClick={() => setDone(null)}
          className="mt-6 text-sm font-semibold text-primary underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  const aria = (n: string) => ({
    id: `f-${n}`,
    name: n,
    "aria-invalid": !!errors[n],
    "aria-describedby": errors[n] ? `e-${n}` : undefined,
  });

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-5 rounded-2xl border bg-card p-6 shadow-card sm:grid-cols-2 sm:p-8"
    >
      <F errors={errors} name="service" l="Required service *" full>
        <select
          {...aria("service")}
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={field}
        >
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
      </F>

      <F errors={errors} name="name" l="Your name *">
        <input {...aria("name")} autoComplete="name" className={field} />
      </F>

      <F errors={errors} name="phone" l="Mobile number *">
        <input
          {...aria("phone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className={field}
        />
      </F>

      <F errors={errors} name="email" l="Email (optional)">
        <input
          {...aria("email")}
          type="email"
          autoComplete="email"
          className={field}
        />
      </F>

      <F errors={errors} name="patientName" l="Patient name">
        <input {...aria("patientName")} className={field} />
      </F>

      <F errors={errors} name="patientAge" l="Patient age">
        <input {...aria("patientAge")} inputMode="numeric" className={field} />
      </F>

      <F errors={errors} name="condition" l="Patient condition (brief)">
        <input
          {...aria("condition")}
          placeholder="e.g. bedridden after hip surgery"
          className={field}
        />
      </F>

      <F
        errors={errors}
        name="address"
        l={isAmb ? "Pickup location *" : "Home address *"}
        full
      >
        <input
          {...aria("address")}
          autoComplete="street-address"
          className={field}
        />
      </F>

      {isAmb && (
        <>
          <F errors={errors} name="destination" l="Destination">
            <input {...aria("destination")} className={field} />
          </F>

          <F errors={errors} name="ambulanceType" l="Ambulance type">
            <select {...aria("ambulanceType")} className={field}>
              <option value="">Select type</option>
              <option>ALS Ambulance (Road)</option>
              <option>Train Ambulance</option>
              <option>Air Ambulance</option>
            </select>
          </F>

          <F errors={errors} name="currentHospital" l="Current hospital (if any)">
            <input {...aria("currentHospital")} className={field} />
          </F>

          <F
            errors={errors}
            name="receivingHospital"
            l="Receiving hospital (if any)"
          >
            <input {...aria("receivingHospital")} className={field} />
          </F>
        </>
      )}

      <F errors={errors} name="date" l={isAmb ? "Travel date" : "Preferred date"}>
        <input {...aria("date")} type="date" className={field} />
      </F>

      <F errors={errors} name="time" l="Preferred time">
        <input {...aria("time")} type="time" className={field} />
      </F>

      <F errors={errors} name="message" l="Additional requirement" full>
        <textarea {...aria("message")} rows={3} className={`${field} py-3`} />
      </F>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-muted-foreground">
          <input
            id="f-consent"
            name="consent"
            type="checkbox"
            className="mt-1 size-5 accent-primary"
            aria-invalid={!!errors["consent"]}
          />
          <span>
            I agree that Life Save Home Care may contact me about this request.
            Please share only basic details — avoid detailed medical records.
            See our{" "}
            <a
              href="/privacy-policy"
              className="font-semibold text-primary underline"
            >
              Privacy Policy
            </a>.
          </span>
        </label>

        {errors["consent"] && (
          <p className="mt-1 text-sm font-medium text-destructive">
            {errors["consent"]}
          </p>
        )}
      </div>

      {submissionError && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive sm:col-span-2"
        >
          {submissionError}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="min-h-12 rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
      >
        {saving ? "Saving your request..." : "Send booking request"}
      </button>

      <p className="text-xs text-muted-foreground sm:col-span-2">
        Submitting saves your basic enquiry details and opens WhatsApp with
        your full request. Please press Send in WhatsApp so our team receives
        the complete details. Services are confirmed after our team speaks
        with you, subject to availability. In a medical emergency, call 112.
      </p>
    </form>
  );
}

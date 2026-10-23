import { Link } from "@tanstack/react-router";
import { CalendarCheck, Phone } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { SITE, waLink, WA_GENERAL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
export const ctaStyles = {
  primary: cn(base, "bg-primary text-primary-foreground hover:bg-primary/90"),
  call: cn(base, "bg-emergency text-emergency-foreground hover:bg-emergency/90"),
  whatsapp: cn(base, "bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"),
  outline: cn(base, "border border-input bg-card text-foreground hover:bg-secondary"),
  ghostLight: cn(base, "border border-ink-foreground/30 text-ink-foreground hover:bg-ink-foreground/10"),
};


export function CallButton({
  className,
  label = "Call Now",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={SITE.phoneTel}
      onClick={() =>
        trackEvent("phone_click", {
          button_label: label,
        })
      }
      className={cn(ctaStyles.call, className)}
      aria-label={`Call ${SITE.phoneDisplay}`}
    >
      <Phone className="size-4" aria-hidden="true" /> {label}
    </a>
  );
}

export function WhatsAppButton({
  className,
  message = WA_GENERAL,
  label = "WhatsApp Us",
}: {
  className?: string;
  message?: string;
  label?: string;
}) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent("whatsapp_click", {
          button_label: label,
        })
      }
      className={cn(ctaStyles.whatsapp, className)}
    >
      <FontAwesomeIcon
        icon={faWhatsapp}
        className="size-5"
        aria-hidden="true"
      />
      {label}
    </a>
  );
}


export function BookButton({ className, service, label = "Book a Service" }: { className?: string; service?: string | undefined; label?: string }) {
  return (
    <Link to="/book" search={service ? { service } : {}} className={cn(ctaStyles.primary, className)}>
      <CalendarCheck className="size-4" aria-hidden="true" /> {label}
    </Link>
  );
}

export function CtaBand({ title = "Need care at home in Patna?", text = "Talk to our team about your requirement. We will explain the options and help you plan the next step.", service, ambulance }: { title?: string; text?: string; service?: string | undefined; ambulance?: boolean }) {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container-site flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
          <p className="mt-2 text-ink-foreground/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <CallButton />
          <WhatsAppButton message={ambulance ? "Hello Life Save Home Care, I need ambulance assistance. Please contact me." : WA_GENERAL} />
          <BookButton service={service} />
        </div>
      </div>
    </section>
  );
}

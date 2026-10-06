import { Link } from "@tanstack/react-router";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { byCategory } from "@/data/services";
import { DISCLAIMER, SITE, waLink } from "@/lib/site";
import { Logo } from "./Header";

const cols = [
  { title: "Company", links: [["/", "Home"], ["/about-us", "About Us"], ["/services", "All Services"], ["/contact", "Contact"], ["/blog", "Blog"]] },
  { title: "Home Healthcare", links: byCategory("home").filter((s) => s.confirmed).map((s) => [`/${s.slug}`, s.name]) },
  { title: "Specialized Care", links: byCategory("specialized").map((s) => [`/${s.slug}`, s.name]) },
  { title: "Ambulance", links: [["/ambulance-services-patna", "Ambulance Services"], ...byCategory("ambulance").map((s) => [`/${s.slug}`, s.name])] },
];

export function Footer() {
  return (
    <footer className="bg-ink pb-24 text-ink-foreground lg:pb-0">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <div className="inline-block rounded-xl bg-card p-2 text-card-foreground"><Logo /></div>
          <address className="mt-5 space-y-1 text-sm not-italic text-ink-foreground/80">
            <p className="font-semibold text-ink-foreground">{SITE.name}</p>
            <p>{SITE.addressLine1}, Patna-{SITE.postalCode}</p>
            <p>{SITE.addressLine2}</p>
            <p className="pt-2"><a href={SITE.phoneTel} className="hover:underline">{SITE.phoneDisplay}</a></p>
            <p><a href={`mailto:${SITE.email}`} className="break-all hover:underline">{SITE.email}</a></p>
            <p className="pt-2 text-xs">GSTIN: {SITE.gstin}</p>
          </address>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h2 className="text-sm font-bold uppercase tracking-wider">{c.title}</h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-foreground/75">
              {c.links.map(([to, l]) => <li key={to}><a href={to} className="hover:text-ink-foreground hover:underline">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-ink-foreground/15">
        <div className="container-site space-y-4 py-6 text-xs text-ink-foreground/65">
          <p className="max-w-4xl">{DISCLAIMER}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} {SITE.name}</span>
            <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <Link to="/terms" className="hover:underline">Terms & Conditions</Link>
            <Link to="/disclaimer" className="hover:underline">Disclaimer</Link>
            <a href="/sitemap.xml" className="hover:underline">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t bg-card pb-[env(safe-area-inset-bottom)] lg:hidden">
      <a href={SITE.phoneTel} className="flex min-h-16 flex-col items-center justify-center gap-1 bg-emergency text-xs font-bold text-emergency-foreground">
        <Phone className="size-5" aria-hidden="true" /> CALL NOW
      </a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-16 flex-col items-center justify-center gap-1 bg-whatsapp text-xs font-bold text-whatsapp-foreground">
        <MessageCircle className="size-5" aria-hidden="true" /> WHATSAPP
      </a>
      <Link to="/book" className="flex min-h-16 flex-col items-center justify-center gap-1 bg-primary text-xs font-bold text-primary-foreground">
        <CalendarCheck className="size-5" aria-hidden="true" /> BOOK SERVICE
      </Link>
    </nav>
  );
}

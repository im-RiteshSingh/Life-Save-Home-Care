import { Link, useRouter } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Menu,
  Phone,
  X,
  HeartPulse,
  HandHeart,
  Stethoscope,
  Activity,
  TestTube,
  Ambulance,
  TrainFront,
  Plane,
  
} from "lucide-react";
import { byCategory } from "@/data/services";
import { SITE } from "@/lib/site";
import { BookButton, CallButton, WhatsAppButton } from "./Cta";
import logoAsset from "@/assets/logo.png";
import { Button } from "@/components/ui/button";

const movingServices = [
  {
    label: "ICU Setup",
    icon: HeartPulse,
    to: "/icu-setup-critical-care-at-home",
  },
  {
    label: "Nursing Care",
    icon: HandHeart,
    to: "/nursing-care-at-home-patna",
  },
  {
    label: "Doctor Visit",
    icon: Stethoscope,
    to: "/doctor-visit-at-home-patna",
  },
  {
    label: "Physiotherapy",
    icon: Activity,
    to: "/physiotherapy-at-home-patna",
  },
  {
    label: "Blood Test",
    icon: TestTube,
    to: "/blood-test-at-home-patna",
  },
  {
    label: "Road Ambulance",
    icon: Ambulance,
    to: "/road-ambulance-patna",
  },
  {
    label: "Train Ambulance",
    icon: TrainFront,
    to: "/train-ambulance-patna",
  },
  {
    label: "Air Ambulance",
    icon: Plane,
    to: "/air-ambulance-patna",
  },
];

const icuSubServices = [
  {
    label: "Semi ICU Setup at Home",
    to: "/semi-icu-setup-at-home-patna",
  },
  {
    label: "Full ICU Setup at Home",
    to: "/full-icu-setup-at-home-patna",
  },
  {
    label: "General ICU Setup at Home",
    to: "/general-icu-setup-at-home-patna",
  },
];


const groups = [
  {
    label: "Services",
    items: byCategory("home").map((s) => ({
      to: `/${s.slug}`,
      label: s.name,
    })),
    all: "/services",
    allLabel: "View all services →",
  },
  {
    label: "Ambulance",
    items: byCategory("ambulance").map((s) => ({
      to: `/${s.slug}`,
      label: s.name,
    })),
    all: "/ambulance-services-patna",
    allLabel: "View all ambulance services →",
  },
  {
    label: "Specialized Care",
    items: byCategory("specialized").map((s) => ({
      to: `/${s.slug}`,
      label: s.name,
    })),
    all: "/specialized-care",
    allLabel: "View all specialized care →",
  },
];

export function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5"
      aria-label="Life Save Home Care – home"
    >
      <img
        src={logoAsset}
        alt=""
        width={644}
        height={760}
        className="h-18 w-auto shrink-0 transition-transform duration-300 hover:scale-105 xl:h-[72px]"
        aria-hidden="true"
      />

      <span className="leading-tight">
        <span className="block whitespace-nowrap text-xl font-extrabold text-brand xl:text-2xl">
          LIFE SAVE
        </span>

        <span className="block text-base font-bold text-foreground xl:text-lg">
          Home Care
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  useEffect(() => router.subscribe("onResolved", () => {
    setOpen(false);
    setActiveGroup(null);
  }), [router]);
  return (
    <>
    
<div className="bg-emergency text-emergency-foreground">
  <div className="container-site flex items-center gap-3">

    {/* Existing scrolling announcement */}
    <div className="min-w-0 flex-1 overflow-hidden">
      <div className="announcement-marquee flex w-max items-center">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center gap-6 pr-6 py-2 text-xs font-semibold sm:text-sm"
            aria-hidden={group === 1}
          >
            <span className="flex shrink-0 items-center gap-2 whitespace-nowrap">
              <HeartPulse className="size-4" aria-hidden="true" />
              24/7 Healthcare &amp; Emergency Assistance
            </span>

            <span className="h-5 w-px shrink-0 bg-white/40" aria-hidden="true" />

            {movingServices.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  key={service.to}
                  to={service.to}
                  tabIndex={group === 1 ? -1 : undefined}
                  className="flex shrink-0 items-center gap-1.5 whitespace-nowrap hover:underline"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  <span>{service.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </div>

    {/* Admin Login - Desktop only */}
<Link
  to="/admin/login"
  className="hidden xl:inline-flex shrink-0 rounded-md border border-white/80 bg-white px-3 py-1.5 text-xs font-bold text-red-700 transition hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
>
  Admin Login
</Link>

  </div>
</div>



      <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur" onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        setOpen(false);
        setActiveGroup(null);
        const target = event.target as HTMLElement;
        const trigger = target.closest("[data-nav-group]")?.querySelector<HTMLButtonElement>("button");
        if (trigger) trigger.focus();
        else if (open) menuButton.current?.focus();
      }}>
        <div className="container-site flex h-20 items-center justify-between gap-4 xl:h-24">
          <Logo />
          <nav aria-label="Main" className="site-nav hidden items-center gap-1 xl:flex">
            <Link to="/" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-secondary" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }}>Home</Link>
            <Link to="/about-us" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-secondary" activeProps={{ className: "text-primary" }}>About Us</Link>
            {groups.map((g) => (
              <div key={g.label} data-nav-group className="relative" onMouseEnter={() => setActiveGroup(g.label)} onMouseLeave={() => setActiveGroup(null)} onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setActiveGroup(null);
              }}>
                <Button type="button" variant="ghost" className="h-auto gap-1 rounded-lg px-3 py-2" aria-expanded={activeGroup === g.label} aria-controls={`nav-${g.label.replaceAll(" ", "-")}`} onClick={() => setActiveGroup(activeGroup === g.label ? null : g.label)} onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    const group = event.currentTarget.parentElement;
                    setActiveGroup(g.label);
                    window.setTimeout(() => group?.querySelector<HTMLAnchorElement>("ul a")?.focus(), 180);
                  }
                }}>
                  {g.label} <ChevronDown className={`size-4 transition-transform ${activeGroup === g.label ? "rotate-180" : ""}`} aria-hidden="true" />
                </Button>
                <div id={`nav-${g.label.replaceAll(" ", "-")}`} className={`absolute left-0 top-full w-72 pt-2 transition-[opacity,transform,visibility] duration-150 ${activeGroup === g.label ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}>
                  <ul className="rounded-xl border bg-popover p-2 shadow-lift">
{g.items.map((i) => (
  i.to === "/icu-setup-critical-care-at-home" ? (
    <li key={i.to} className="relative group/icu">
      <Link
        to={i.to}
        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-secondary"
      >
        <span>{i.label}</span>
        <ChevronDown className="size-4 -rotate-90" aria-hidden="true" />
      </Link>

      <div className="absolute left-full top-0 z-50 w-64 pl-1 invisible opacity-0 transition-all duration-150 group-hover/icu:visible group-hover/icu:opacity-100 group-focus-within/icu:visible group-focus-within/icu:opacity-100">
        <ul className="rounded-xl border bg-popover p-2 shadow-lift">
          {icuSubServices.map((sub) => (
            <li key={sub.to}>
              <Link
                to={sub.to}
                className="block rounded-lg px-3 py-2 text-sm hover:bg-secondary"
              >
                {sub.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  ) : (
    <li key={i.to}>
      <Link
        to={i.to}
        className="block rounded-lg px-3 py-2 text-sm hover:bg-secondary"
      >
        {i.label}
      </Link>
    </li>
  )
))}
                  </ul>
                </div>
              </div>
            ))}
            <Link to="/blog" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-secondary" activeProps={{ className: "text-primary" }}>Blog</Link>
            <Link to="/gallery" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-secondary" activeProps={{ className: "text-primary" }}>Gallery</Link>
            <Link to="/contact" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-secondary" activeProps={{ className: "text-primary" }}>Contact</Link>
          </nav>
         
<div className="hidden items-center gap-2 xl:flex">
  <CallButton className="min-h-10 px-3" />

  <div className="hidden 2xl:block">
    <BookButton className="min-h-10 px-4" />
  </div>

 
</div>


          <div className="flex items-center gap-2 xl:hidden">
            <a href={SITE.phoneTel} className="grid size-11 place-items-center rounded-full bg-emergency text-emergency-foreground" aria-label="Call now">
              <Phone className="size-5" aria-hidden="true" />
            </a>
            <Button ref={menuButton} variant="outline" size="icon" type="button" onClick={() => setOpen((o) => !o)} className="size-11 rounded-full" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}>
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="site-nav max-h-[calc(100dvh-10rem)] overflow-y-auto overscroll-contain border-t bg-card xl:hidden">
            <div className="container-site space-y-1 py-4" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
            {(
  [
    ["/", "Home"],
    ["/about-us", "About Us"],
    ["/services", "All Services"],
    ["/blog", "Blog"],
    ["/gallery", "Gallery"],
    ["/contact", "Contact"],
  ] as const
).map(([to, label]) => (
  <Link
    key={to}
    to={to}
    className="block rounded-lg px-3 py-3 font-semibold hover:bg-secondary"
  >
    {label}
  </Link>
))}
              {groups.map((g) => (
                <details key={g.label} className="rounded-lg">
                  <summary className="cursor-pointer px-3 py-3 font-semibold">{g.label}</summary>
                  <ul className="pb-2 pl-3">
                    {g.items.map((i) => (
  i.to === "/icu-setup-critical-care-at-home" ? (
    <li key={i.to}>
      <details className="rounded-lg">
        <summary className="cursor-pointer px-3 py-2 text-sm font-medium hover:bg-secondary">
          {i.label}
        </summary>

        <ul className="ml-3 border-l pl-3">
          <li>
            <Link
              to={i.to}
              className="block px-3 py-2 text-sm text-muted-foreground hover:bg-secondary"
            >
              ICU Setup Overview
            </Link>
          </li>

          {icuSubServices.map((sub) => (
            <li key={sub.to}>
              <Link
                to={sub.to}
                className="block px-3 py-2 text-sm text-muted-foreground hover:bg-secondary"
              >
                {sub.label}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </li>
  ) : (
    <li key={i.to}>
      <Link
        to={i.to}
        className="block px-3 py-2 text-sm text-muted-foreground hover:bg-secondary"
      >
        {i.label}
      </Link>
    </li>
  )
))}
                  </ul>
                </details>
              ))}
             
              <div className="flex flex-col gap-2 pt-3">
  <WhatsAppButton />
  <BookButton />

  {/* Admin Login - Mobile Menu */}
  <Link
    to="/admin/login"
    className="flex min-h-12 w-full items-center justify-center rounded-full border-2 border-red-700 bg-white px-4 py-3 text-base font-bold text-red-700 transition hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
  >
    Admin Login
  </Link>
</div>
 
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

import { GoogleReviews } from "@/components/site/GoogleReviews";
import { useEffect, useState,useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Clock, HeartHandshake, Home, MapPin, Phone, ShieldCheck, Stethoscope, Users } from "lucide-react";
import hero from "@/assets/hero-home-nursing.jpg";
import ambulanceImg from "@/assets/ambulance.jpg";
import { byCategory, homeSteps } from "@/data/services";
import { SITE, SERVICE_AREAS, WA_AMBULANCE } from "@/lib/site";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { BookButton, CallButton, CtaBand, WhatsAppButton } from "@/components/site/Cta";
import { ServiceCard } from "@/components/site/ServiceCard";
import { FaqList, faqLd } from "@/components/site/FaqList";
import bannerHomeCare from "@/assets/banner-home-care.jpg";
import bannerDoctorVisit from "@/assets/banner-doctor-visit.jpg";
import bannerAmbulance from "@/assets/banner-ambulance.jpg";
import bannerIcuSetup from "@/assets/banner-icu-setup.jpg";
const faqs = [
  { q: "What home healthcare services do you provide ?", a: "We provide ICU setup at home, nursing care at home, doctor consultation at home, physiotherapy at home and blood tests at home, alongside road, train and air ambulance services. Contact us to confirm arrangements." },
  { q: "How can I book a service?", a: "Call or WhatsApp +91 9771779715, or fill in the booking form. Our team will discuss the requirement and confirm availability." },
  { q: "Are services available 24/7?", a: "Our team can be reached 24/7 for healthcare and emergency assistance. Specific services are arranged subject to availability." },
  { q: "How much do your services cost?", a: "Charges depend on the service, the patient's condition and duration. Contact us for a clear quote based on your requirement." },
  { q: "Which areas do you serve?", a: "We are based in Kankarbagh and serve families across Bihar. Call us to confirm coverage for your locality." },
  { q: "Is home care a replacement for hospital care?", a: "No. Home healthcare supports patients who are stable enough to be cared for at home. In an emergency, go to the nearest hospital or call 112." },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta(
      "Home Healthcare Services in Patna | Life Save Home Care",
      "Life Save Home Care offers Home Healthcare Services in Patna, including ICU setup, nursing, doctor visits, physiotherapy, blood tests, and ambulance services.",
      "/",
    ),
    scripts: [faqLd(faqs)],
  }),
  component: Index,
});

const trust = [
  { icon: ShieldCheck, title: "Qualified Medical Staff", text: "Care delivered by trained nursing and healthcare staff." },
  { icon: Clock, title: "24/7 Availability", text: "Reach our team any time for healthcare and emergency assistance." },
  { icon: Users, title: "500+ Families Served", text: "Families across Patna have trusted us with care at home." },
  { icon: HeartHandshake, title: "Compassionate Care", text: "We treat every patient with patience, dignity and respect." },
  { icon: Home, title: "Home-Based Convenience", text: "Recovery in familiar surroundings, close to family." },
  { icon: Stethoscope, title: "Many Services, One Call", text: "Nursing, ICU, physiotherapy and ambulance coordinated together." },
];
const heroSlides = [
   {
  image: bannerIcuSetup,
  eyebrow: "ICU SETUP AT HOME · PATNA, BIHAR",
  description:
    "Get professional ICU equipment and critical care support in the comfort of your home.",
},
  {
    image: bannerHomeCare,
    eyebrow: "HOME HEALTHCARE · PATNA, BIHAR",
    description:
      "Compassionate nursing, ICU setup and medical support in the comfort of your home.",
  },
  {
    image: bannerDoctorVisit,
    eyebrow: "DOCTOR VISITS · NURSING CARE · PATNA, BIHAR",
    description:
      "Get professional medical consultation and skilled nursing care for your loved ones at home.",
  },
  {
    image: bannerAmbulance,
    eyebrow: "24/7 HEALTHCARE & EMERGENCY ASSISTANCE · PATNA, BIHAR",
    description:
      "Explore road, train and air ambulance services for patient transportation.",
  },

];

const getActiveSlide = (index: number) =>
  heroSlides[index] ?? heroSlides[0]!;

function Index() {
  const home = byCategory("home");
  const amb = byCategory("ambulance");
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = getActiveSlide(activeSlide);
  const pageRef = useRef<HTMLDivElement | null>(null);

useEffect(() => {
  const page = pageRef.current;
  if (!page) return;

  const elements = page.querySelectorAll(".reveal-on-scroll");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px",
    }
  );

  elements.forEach((element) => observer.observe(element));

  return () => observer.disconnect();
}, []);


useEffect(() => {
  const page = pageRef.current;
  if (!page) return;

  const elements = page.querySelectorAll(".reveal-on-scroll");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px",
    }
  );

  elements.forEach((element) => {
    element.classList.add("is-reveal-ready");
    observer.observe(element);
  });

  return () => observer.disconnect();
}, []);

useEffect(() => {
  const timer = window.setInterval(() => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  }, 5000);

  return () => window.clearInterval(timer);
}, []);
  return (
    <div ref={pageRef}>
      
<section className="home-hero relative bg-ink text-hero-foreground">
  {heroSlides.map((slide, index) => (
    <img
      key={slide.image}
      src={slide.image}
      alt=""
      aria-hidden="true"
      fetchPriority={index === 0 ? "high" : "auto"}
      className={`absolute inset-0 -z-20 h-full w-full object-cover object-center transition-opacity duration-1000 ${
        activeSlide === index ? "opacity-100" : "opacity-0"
      }`}
    />
  ))}

  <div className="hero-scrim absolute inset-0 -z-10" aria-hidden="true" />

  <div className="container-site py-7 sm:py-12 lg:py-14">
    <div
  key={activeSlide}
  className="hero-copy max-w-2xl animate-hero-reveal"
>
      <p className="text-xs font-bold uppercase">
        {currentSlide.eyebrow}
      </p>

      <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] sm:text-5xl">
        Professional Home Healthcare Services in Patna
      </h1>

      <p className="mt-4 max-w-xl text-base font-medium text-hero-foreground/90 sm:text-lg">
        {currentSlide.description}
      </p>

      <p className="mt-3 max-w-xl text-sm leading-relaxed text-hero-foreground/80 sm:text-base">
        Life Save Home Care offers Home Healthcare Services in Patna,
        including ICU setup, nursing, doctor visits, physiotherapy,
        blood tests, and ambulance services.
      </p>

      <div className="mt-5 flex flex-wrap gap-3 sm:mt-8">
        <CallButton />
        <WhatsAppButton />
        <BookButton />
      </div>

      <a
        href={SITE.phoneTel}
        className="mt-4 inline-flex items-center gap-2 text-2xl font-extrabold text-hero-foreground hover:underline sm:mt-6"
      >
        <Phone className="size-6" aria-hidden="true" />
        {SITE.phoneDisplay}
      </a>

      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-hero-foreground/90 sm:mt-6 sm:text-sm">
        {["Qualified Medical Staff", "24/7 Availability", "500+ Families Served"].map((t) => (
          <li key={t} className="flex items-center gap-1.5">
            <Check className="size-4 shrink-0" aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex gap-2 sm:mt-6" aria-label="Hero slides">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Show slide ${index + 1}`}
            aria-pressed={activeSlide === index}
            onClick={() => setActiveSlide(index)}
            className={`h-2.5 rounded-full transition-all ${
              activeSlide === index ? "w-8 bg-white" : "w-2.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>

    <a
      href="/ambulance-services-patna"
      className="mt-5 flex max-w-sm items-center justify-between gap-3 border-t border-hero-foreground/30 pt-4 sm:mt-8 sm:pt-5"
    >
      <span>
        <span className="block text-xs font-bold uppercase">Emergency</span>
        <span className="block font-bold">Need an ambulance?</span>
        <span className="block text-sm text-hero-foreground/80">
          Road · Train · Air
        </span>
      </span>
      <span className="rounded-full bg-emergency px-4 py-2 text-sm font-semibold text-emergency-foreground">
        Get help
      </span>
    </a>
  </div>
</section>

  

      <section className="reveal-on-scroll py-16 lg:py-20">
        <div className="container-site">
          <p className="eyebrow">Our Services</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold md:text-4xl">Home Healthcare Services</h2>
            <Link to="/services" className="font-semibold text-primary hover:underline">View all services →</Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...home, ...amb].map((s) => <ServiceCard key={s.slug} s={s} showImage />)}
          </div>
        </div>
      </section>

      <section className="reveal-on-scroll bg-ink py-16 text-ink-foreground lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:items-center">
          <img src={ambulanceImg} alt="Ambulance with paramedic ready for patient transfer in Patna" width={1408} height={1008} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
          <div>
            <p className="eyebrow">Emergency Transport</p>
             <h2 className="mt-2 text-3xl font-bold md:text-4xl">Road, Train & Air Ambulance Services</h2>
             <p className="mt-4 text-ink-foreground/80">Discuss road transport including ALS ambulance, train transfers and air ambulance arrangements with our team. The right option depends on the patient's condition, destination and availability.</p>
            <ul className="mt-6 space-y-3">
              {amb.map((s) => (
                <li key={s.slug}>
                  <a href={`/${s.slug}`} className="flex items-center justify-between rounded-xl border border-ink-foreground/15 p-4 hover:bg-ink-foreground/5">
                    <span><span className="block font-bold">{s.name}</span><span className="text-sm text-ink-foreground/70">{s.short}</span></span>
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3"><CallButton label="Call for Ambulance" /><WhatsAppButton message={WA_AMBULANCE} /></div>
          </div>
        </div>
      </section>


      <section className="reveal-on-scroll py-16 lg:py-20">
        <div className="container-site">
          <p className="eyebrow">Specialized Care</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold md:text-4xl">Specialized Care at Home</h2>
            <Link to="/specialized-care" className="font-semibold text-primary hover:underline">View specialized care →</Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {byCategory("specialized").map((s) => <ServiceCard key={s.slug} s={s} showImage />)}
          </div>
        </div>
      </section>

      <section className="reveal-on-scroll border-b bg-card py-12">
        <div className="container-site flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Gallery</p>
            <h2 className="mt-2 text-3xl font-bold">Our Care & Services Gallery</h2>
            <p className="mt-3 text-muted-foreground">Care journeys shared with permission .</p>
          </div>
          <Link to="/gallery" className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary px-6 font-semibold text-primary hover:bg-secondary">View Gallery →</Link>
        </div>
      </section>

      <section className="reveal-on-scroll bg-secondary/60 py-16 lg:py-20">
        <div className="container-site">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">From your first call to care at home</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeSteps.map((st, i) => (
              <li key={st.title} className="rounded-2xl border bg-card p-6">
                <span className="grid size-10 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
                <h3 className="mt-4 font-bold">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="reveal-on-scroll py-16 lg:py-20">
        <div className="container-site">
          <p className="eyebrow">Why families choose us</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">Why Families Choose Life Save Home Care</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trust.map((t) => (
              <div key={t.title} className="rounded-2xl border bg-card p-6 shadow-card">
                <t.icon className="size-7 text-teal" aria-hidden="true" />
                <h3 className="mt-4 font-bold">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
            <GoogleReviews />

    
<section className="reveal-on-scroll bg-primary-soft py-16">
  <div className="container-site grid gap-8 lg:grid-cols-2 lg:items-center">
    <div>
      <h2 className="text-3xl font-bold">
        Home Healthcare Services in Patna
      </h2>

       <p className="mt-3 text-muted-foreground">Based in Kankarbagh, we support families across Bihar. Call to confirm coverage for your locality.</p>

      <ul className="mt-5 flex flex-wrap gap-2">
      {SERVICE_AREAS.map((city: string) => {
          const slug = city.toLowerCase() === "patna"
            ? null
            : city.toLowerCase() === "bihar sharif"
              ? "bihar-sharif"
              : city.toLowerCase() === "ara"
                ? "ara"
                : city.toLowerCase();

          return (
            <li key={city}>
              {slug === null ? (
                <Link
                  to="/services"
                  className="inline-flex rounded-full bg-card px-4 py-2 text-sm font-medium text-primary shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {city}
                </Link>
              ) : (
                <Link
                  to="/home-healthcare/$city"
                  params={{ city: slug }}
                  className="inline-flex rounded-full bg-card px-4 py-2 text-sm font-medium text-primary shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {city}
                </Link>
              )}
            </li>
          );
        })}
      </ul>

      <a
        href={SITE.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
      >
        <MapPin className="size-5" aria-hidden="true" />
        {SITE.addressLine1}, {SITE.city}, {SITE.region} - {SITE.postalCode}
      </a>
    </div>

    <iframe
      title="Life Save Home Care location on Google Maps"
      src={SITE.mapsEmbed}
      loading="lazy"
      className="h-72 w-full rounded-2xl border"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>
</section>


      <FaqList faqs={faqs} />
      <CtaBand />
    </div>
  );
}
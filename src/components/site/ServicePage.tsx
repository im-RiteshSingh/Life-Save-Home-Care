import { Check, MapPin, ShieldAlert, X } from "lucide-react";
import { getService, homePrep, homeSteps, type Service } from "@/data/services";
import { DISCLAIMER, SERVICE_AREAS, WA_AMBULANCE, WA_GENERAL } from "@/lib/site";
import { Breadcrumbs, breadcrumbLd, pageMeta } from "./Breadcrumbs";
import { BookButton, CallButton, CtaBand, WhatsAppButton } from "./Cta";
import { FaqList, faqLd } from "./FaqList";
import { images, nameFor } from "./links";

function crumbs(s: Service) {
  const parent =
    s.category === "ambulance" ? { label: "Ambulance", to: "/ambulance-services-patna" } : s.category === "specialized" ? { label: "Specialized Care", to: "/specialized-care" } : { label: "Services", to: "/services" };
  return [parent, { label: s.name }];
}

export function serviceHead(slug: string) {
  const s = getService(slug);
  const path = `/${s.slug}`;
  const m = pageMeta(s.metaTitle, s.metaDescription, path, "article");
  return {
    ...m,
    scripts: [
      breadcrumbLd(crumbs(s), path),
      faqLd(s.faqs),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          description: s.short,
          areaServed: { "@type": "City", name: "Patna" },
          provider: { "@type": "MedicalBusiness", name: "Life Save Home Care", telephone: "+919771779715" },
        }),
      },
    ],
  };
}

function Section({ title, children, muted }: { title: string; children: React.ReactNode; muted?: boolean }) {
  return (
    <section className={muted ? "bg-secondary/60 py-14" : "py-14"}>
      <div className="container-site">
        <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const s = getService(slug);
  const amb = s.category === "ambulance";
  const steps = s.steps ?? homeSteps;
  const prep = s.preparation ?? homePrep;
  const wa = amb ? WA_AMBULANCE : `${WA_GENERAL} (${s.name})`;

  return (
    <>
      <section className="border-b bg-card">
        <div className="container-site grid gap-10 py-10 lg:grid-cols-2 lg:items-center lg:py-16">
          <div>
            <Breadcrumbs items={crumbs(s)} />
            {!s.confirmed && (
              <p className="mt-5 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">
                Enquire for availability — not yet a regular service
              </p>
            )}
            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{s.h1}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{s.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton service={s.slug} label={amb ? "Book Ambulance" : "Book This Service"} />
              <CallButton />
              <WhatsAppButton message={wa} />
            </div>
          </div>
          <figure>
            <img src={images[s.image]} alt={amb ? `Illustrative image of ${s.name.toLowerCase()}` : `${s.name} in Patna`} width={1408} height={1008} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift" />
            {amb && <figcaption className="mt-2 text-xs text-muted-foreground">Illustrative image — not a photograph of our fleet.</figcaption>}
          </figure>
        </div>
      </section>

      <Section title="Who needs this service?">
        <ul className="grid gap-3 sm:grid-cols-2">
          {s.whoNeeds.map((w) => (
            <li key={w} className="flex gap-3 rounded-xl border bg-card p-4">
              <Check className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" /> <span>{w}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="What we provide" muted>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.provides.map((p) => (
            <div key={p.title} className="rounded-2xl border bg-card p-6 shadow-card">
              <h3 className="font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
        {s.options && (
          <div className="mt-10">
            <h3 className="text-lg font-bold">Service options</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.options.map((o) => <li key={o} className="rounded-full border bg-card px-4 py-2 text-sm font-medium">{o}</li>)}
            </ul>
          </div>
        )}
        <div className="mt-10 flex flex-wrap gap-3"><BookButton service={s.slug} /><CallButton /></div>
      </Section>

      {(s.included || s.notIncluded) && (
        <Section title="What is included?">
          <div className="grid gap-6 md:grid-cols-2">
            {s.included && (
              <div className="rounded-2xl border bg-teal-soft p-6">
                <h3 className="font-bold">Included</h3>
                <ul className="mt-4 space-y-3">{s.included.map((i) => <li key={i} className="flex gap-3"><Check className="size-5 shrink-0 text-teal" aria-hidden="true" />{i}</li>)}</ul>
              </div>
            )}
            {s.notIncluded && (
              <div className="rounded-2xl border bg-card p-6">
                <h3 className="font-bold">Not included</h3>
                <ul className="mt-4 space-y-3">{s.notIncluded.map((i) => <li key={i} className="flex gap-3 text-muted-foreground"><X className="size-5 shrink-0" aria-hidden="true" />{i}</li>)}</ul>
              </div>
            )}
          </div>
        </Section>
      )}

      <Section title="How it works" muted>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((st, i) => (
            <li key={st.title} className="rounded-2xl border bg-card p-6">
              <span className="text-sm font-bold text-teal">Step {i + 1}</span>
              <h3 className="mt-1 font-bold">{st.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{st.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={amb ? "Before the transfer" : "Patient preparation"}>
        <div className="grid gap-6 lg:grid-cols-2">
          <ul className="space-y-3">{prep.map((p) => <li key={p} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />{p}</li>)}</ul>
          <div className="rounded-2xl border border-emergency/30 bg-emergency/5 p-6">
            <h3 className="flex items-center gap-2 font-bold"><ShieldAlert className="size-5 text-emergency" aria-hidden="true" /> Safety & medical disclaimer</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{DISCLAIMER}</p>
          </div>
        </div>
      </Section>

      <section className="bg-primary-soft py-14">
        <div className="container-site flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">Pricing — request a quote</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">Charges depend on the patient's condition, duration and support required. Share your requirement and we will explain the options clearly.</p>
          </div>
          <div className="flex flex-wrap gap-3"><WhatsAppButton message={wa} label="Get a Quote" /><CallButton /></div>
        </div>
      </section>

      <FaqList faqs={s.faqs} />

      <Section title="Related services" muted>
        <ul className="flex flex-wrap gap-3">
          {s.related.map((r) => <li key={r}><a href={`/${r}`} className="inline-block rounded-full border bg-card px-4 py-2 text-sm font-semibold text-primary hover:border-primary">{nameFor(r)}</a></li>)}
        </ul>
      </Section>

      <Section title="Service area">
        <p className="flex items-start gap-2 text-muted-foreground"><MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />Based in Kankarbagh, serving families across Patna, Bihar. Call to confirm coverage for your locality.</p>
        <ul className="mt-4 flex flex-wrap gap-2">{SERVICE_AREAS.map((a) => <li key={a} className="rounded-full bg-secondary px-3 py-1.5 text-sm">{a}</li>)}</ul>
      </Section>

      <CtaBand service={s.slug} ambulance={amb} title={`Book ${s.name.toLowerCase()} in Patna`} />
    </>
  );
}

import doctorBackground from "@/assets/doctor-consultation-hero.png";
import { Check, MapPin, ShieldAlert, X } from "lucide-react";
import { getService, homePrep, homeSteps, type Service } from "@/data/services";
import { DISCLAIMER, SERVICE_AREAS, WA_AMBULANCE, WA_GENERAL } from "@/lib/site";
import { Breadcrumbs, breadcrumbLd, pageMeta } from "./Breadcrumbs";
import { BookButton, CallButton, CtaBand, WhatsAppButton } from "./Cta";
import { FaqList, faqLd } from "./FaqList";
import { images, nameFor } from "./links";

function crumbs(s: Service) {
  const parent =
    s.category === "ambulance"
      ? { label: "Ambulance", to: "/ambulance-services-patna" }
      : s.category === "specialized"
        ? { label: "Specialized Care", to: "/specialized-care" }
        : { label: "Services", to: "/services" };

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
          provider: {
            "@type": "MedicalBusiness",
            name: "Life Save Home Care",
            telephone: "+919771779715",
          },
        }),
      },
    ],
  };
}

function Section({
  title,
  children,
  muted,
}: {
  title: string;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <section className={muted ? "bg-secondary/60 py-14" : "py-14"}>
      <div className="container-site px-4 sm:px-6">
        <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const s = getService(slug);
  const amb = s.category === "ambulance";
  const isDoctorPage = s.slug === "doctor-visit-at-home-patna";
  const isIcuSetupPage = s.slug === "icu-setup-critical-care-at-home";
  const steps = s.careProcess ?? s.steps ?? homeSteps;
  const prep = s.familyPreparation ?? s.preparation ?? homePrep;
  const wa = amb ? WA_AMBULANCE : `${WA_GENERAL} (${s.name})`;

  return (
    <>
      {isDoctorPage ? (
        <section
          className="relative isolate overflow-hidden border-b bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${doctorBackground})` }}
        >
          <div className="absolute inset-0 -z-10 bg-white/10" />

          <div className="container-site relative z-10 w-full px-4 py-6 sm:px-6 sm:py-10 md:py-12 lg:py-16">
            <Breadcrumbs items={crumbs(s)} />

            {!s.confirmed && (
              <p className="mt-4 inline-block max-w-full rounded-full bg-secondary px-3 py-2 text-xs font-semibold text-muted-foreground">
                Enquire for availability — not yet a regular service
              </p>
            )}

            <h1 className="mt-4 break-words text-2xl font-extrabold leading-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
              {s.h1}
            </h1>

            <p className="mt-4 max-w-2xl break-words text-sm leading-6 text-foreground sm:text-base sm:leading-7 md:text-lg">
              {s.intro}
            </p>

            <div className="mt-6 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <BookButton service={s.slug} label="Book This Service" />
              <CallButton />
              <WhatsAppButton message={wa} />
            </div>
          </div>
        </section>
      ) : (
        <section className="border-b bg-card">
          <div className="container-site grid grid-cols-1 items-center gap-6 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-2 lg:gap-10 lg:py-16">
            <div className="min-w-0">
              <Breadcrumbs items={crumbs(s)} />

              {!s.confirmed && (
                <p className="mt-4 inline-block max-w-full rounded-full bg-secondary px-3 py-2 text-xs font-semibold text-muted-foreground">
                  Enquire for availability — not yet a regular service
                </p>
              )}

              <h1 className="mt-4 break-words text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
                {s.h1}
              </h1>

              <p className="mt-4 break-words text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7 md:text-lg">
                {s.intro}
              </p>

              <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
                <BookButton
                  service={s.slug}
                  label={amb ? "Book Ambulance" : "Book This Service"}
                />
                <CallButton />
                <WhatsAppButton message={wa} />
              </div>
            </div>

            <figure className="min-w-0">
              <img
                src={images[s.image]}
                alt={s.name}
                className="h-56 w-full rounded-2xl object-cover sm:h-72 lg:h-[420px]"
                loading="eager"
              />
              {amb && (
                <figcaption className="mt-2 text-sm text-muted-foreground">
                  Confirm vehicle availability and required medical support before transfer.
                </figcaption>
              )}
            </figure>
          </div>
        </section>
      )}

      <Section title="Who needs this service?">
        <ul className="grid gap-3 sm:grid-cols-2">
          {s.whoNeeds.map((w) => (
            <li key={w} className="flex gap-3 rounded-xl border bg-card p-4">
              <Check className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />
              <span>{w}</span>
            </li>
          ))}
        </ul>
      </Section>


{s.whenRecommended && (
  <Section title="When is this service recommended?" muted>
    <div className="grid gap-4 sm:grid-cols-2">
      {s.whenRecommended.map((item) => (
        <div
          key={item.title}
          className="rounded-2xl border bg-card p-6 shadow-card"
        >
          <h3 className="font-bold">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {item.text}
          </p>
        </div>
      ))}
    </div>
  </Section>
)}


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
              {s.options.map((o) => (
                <li key={o} className="rounded-full border bg-card px-4 py-2 text-sm font-medium">
                  {o}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-10 flex flex-wrap gap-3">
          <BookButton service={s.slug} />
          <CallButton />
        </div>
      </Section>

      {(s.included || s.notIncluded) && (
        <Section title="What is included?">
          <div className="grid gap-6 md:grid-cols-2">
            {s.included && (
              <div className="rounded-2xl border bg-teal-soft p-6">
                <h3 className="font-bold">Included</h3>
                <ul className="mt-4 space-y-3">
                  {s.included.map((i) => (
                    <li key={i} className="flex gap-3">
                      <Check className="size-5 shrink-0 text-teal" aria-hidden="true" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {s.notIncluded && (
              <div className="rounded-2xl border bg-card p-6">
                <h3 className="font-bold">Not included</h3>
                <ul className="mt-4 space-y-3">
                  {s.notIncluded.map((i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground">
                      <X className="size-5 shrink-0" aria-hidden="true" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
        

      )}

{isIcuSetupPage && (
  <Section title="Types of ICU Setup at Home" muted>
    <p className="mb-6 max-w-3xl leading-relaxed text-muted-foreground">
      Life Save Home Care discusses different home ICU equipment
      arrangements based on the patient's condition, the treating
      doctor's recommendations and the availability of appropriate
      equipment and trained healthcare professionals.
    </p>

    <div className="grid gap-5 lg:grid-cols-3">
      {/* Semi ICU */}
      <div className="rounded-2xl border bg-card p-6 shadow-card">
        <h3 className="text-xl font-bold">Semi ICU Setup at Home</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          A semi-ICU arrangement may be considered for patients who
          require additional monitoring and respiratory support,
          as recommended by their treating doctor.
        </p>

        <h4 className="mt-5 font-semibold">Equipment and support</h4>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          {[
            "Patient bed and air bed",
            "Cardiac monitor",
            "BiPAP or CPAP machine",
            "Oxygen cylinders",
            "Infusion machines",
            "Suction machine",
            "Manual BP machine and glucometer",
            "Pulse oximeter and nebulizer",
            "Wheelchair",
            "Emergency kit, Ambu bag and laryngoscope",
            "Bain circuit",
            "Nursing and GDA support",
          ].map((item) => (
            <li key={item} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-teal" />
              {item}
            </li>
          ))}
        </ul>
        <a
         href="/semi-icu-setup-at-home-patna"
        className="mt-5 inline-block font-semibold text-primary hover:underline"
      >
      View Semi ICU Details →
    </a>
      </div>

      {/* Full ICU */}
      <div className="rounded-2xl border border-primary/30 bg-card p-6 shadow-card">
        <h3 className="text-xl font-bold">Full ICU Setup at Home</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          A full home ICU arrangement may be considered for selected
          patients requiring advanced monitoring or respiratory
          support. Clinical assessment is essential before planning
          this arrangement.
        </p>

        <h4 className="mt-5 font-semibold">Equipment and support</h4>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          {[
            "Patient bed and air bed",
            "Cardiac monitor",
            "ICU ventilator",
            "Oxygen cylinders",
            "Infusion machines",
            "Suction machine",
            "Manual BP machine and glucometer",
            "Pulse oximeter and nebulizer",
            "Emergency kit",
            "Ambu bag and laryngoscope",
            "Bain circuit",
            "Emergency medicines as prescribed and arranged by authorised professionals",
            "Nursing support, subject to assessment and availability",
          ].map((item) => (
            <li key={item} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-teal" />
              {item}
            </li>
          ))}
        </ul>
        <a
         href="/full-icu-setup-at-home-patna"
         className="mt-5 inline-block font-semibold text-primary hover:underline"
        >
      View Full ICU Details →
      </a>
      </div>

      {/* General ICU */}
      <div className="rounded-2xl border bg-card p-6 shadow-card">
        <h3 className="text-xl font-bold">General ICU Setup at Home</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          A general ICU arrangement is planned around the patient's
          prescribed monitoring, bedside equipment and nursing
          requirements.
        </p>

        <h4 className="mt-5 font-semibold">Equipment and support</h4>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          {[
            "Patient bed and air bed",
            "Cardiac monitor",
            "Oxygen cylinder",
            "Suction machine",
            "Manual BP machine and glucometer",
            "Pulse oximeter and nebulizer",
            "Wheelchair",
            "Emergency kit",
            "Ambu bag and laryngoscope",
            "Bain circuit",
            "Nursing and GDA support",
            "Physiotherapy visit, when recommended and available",
          ].map((item) => (
            <li key={item} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-teal" />
              {item}
            </li>
          ))}
        </ul>
        <a
        href="/general-icu-setup-at-home-patna"
        className="mt-5 inline-block font-semibold text-primary hover:underline"
          >
      View General ICU Details →
      </a>
      </div>
    </div>

    <div className="mt-6 rounded-xl border border-emergency/20 bg-emergency/5 p-5">
      <h3 className="font-bold">Important Medical Consideration</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        The equipment lists describe possible arrangements and do not
        guarantee that every item will be supplied in every case.
        The treating doctor must determine the appropriate level of
        care, equipment and staffing. Home ICU arrangements are not
        suitable for every critically ill patient and are not
        equivalent to a hospital ICU or emergency department.
      </p>
    </div>

    <div className="mt-8 flex flex-wrap gap-3">
      <WhatsAppButton
        message="Hello, I would like to enquire about ICU setup at home in Patna. Please guide me regarding patient assessment and equipment availability."
        label="Enquire About ICU Setup"
      />
      <CallButton />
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
          <ul className="space-y-3">
            {prep.map((p) => (
              <li key={p} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>

          <div className="rounded-2xl border border-emergency/30 bg-emergency/5 p-6">
            <h3 className="flex items-center gap-2 font-bold">
              <ShieldAlert className="size-5 text-emergency" aria-hidden="true" />
              Safety & medical disclaimer
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{DISCLAIMER}</p>
          </div>
        </div>
      </Section>

      <section className="bg-primary-soft py-14">
        
{s.importantSafety && (
  <Section title="Important Safety Information" muted>
    <div className="grid gap-4 sm:grid-cols-2">
      {s.importantSafety.map((item) => (
        <div
          key={item.title}
          className="rounded-2xl border border-emergency/20 bg-card p-6"
        >
          <h3 className="flex items-center gap-2 font-bold">
            <ShieldAlert
              className="size-5 shrink-0 text-emergency"
              aria-hidden="true"
            />
            {item.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {item.text}
          </p>
        </div>
      ))}
    </div>
  </Section>
)}


      </section>

      
<section className="bg-primary-soft py-14">
  <div className="container-site flex flex-col gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
    <div>
      <h2 className="text-2xl font-bold">
  Need {s.name} in Patna?
</h2>
      <p className="mt-2 max-w-xl text-muted-foreground">
        Contact Life Save Home Care to discuss the patient's condition,
        prescribed care requirements and availability of appropriately
        trained healthcare professionals.
      </p>
    </div>

    <div className="flex flex-wrap gap-3">
      <WhatsAppButton message={wa} label="Enquire Now" />
      <CallButton />
    </div>
  </div>
</section>



      <FaqList faqs={s.faqs} />

      <Section title="Related services" muted>
        {s.slug === "train-ambulance-patna" && s.cities && (
  <Section title="Cities We Serve" muted>
    <p className="max-w-3xl text-muted-foreground">
      Across India, We're Always Within Reach. Contact us to enquire about
      train ambulance transfers to or from these cities. Route and service
      availability will be confirmed before booking.
    </p>

    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {s.cities.map((city) => (
        <div
          key={city}
          className="flex min-w-0 items-start gap-2 rounded-xl border bg-card p-4 transition hover:border-primary/40 hover:shadow-card"
        >
          <MapPin
            className="mt-0.5 size-5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <span className="break-words text-sm font-medium">
            Train Ambulance Service in {city}
          </span>
        </div>
      ))}
    </div>

    <div className="mt-6">
      <WhatsAppButton
        message="Hello, I would like to enquire about train ambulance service. Please confirm route availability and charges."
        label="Enquire Now"
      />
    </div>
  </Section>
)}
        <ul className="flex flex-wrap gap-3">
          {s.related.map((r) => (
            <li key={r}>
              <a
                href={`/${r}`}
                className="inline-block rounded-full border bg-card px-4 py-2 text-sm font-semibold text-primary hover:border-primary"
              >
                {nameFor(r)}
              </a>
            </li>
          ))}
        </ul>
      </Section>

    {s.slug !== "train-ambulance-patna" && (
  <Section title="Service area">
    <p className="flex items-start gap-2 text-muted-foreground">
      <MapPin
        className="mt-0.5 size-5 shrink-0 text-primary"
        aria-hidden="true"
      />
      Based in Kankarbagh, serving families across Bihar. Call to confirm
      coverage for your locality.
    </p>

    <ul className="mt-4 flex flex-wrap gap-2">
      {SERVICE_AREAS.map((a) => (
        <li
          key={a}
          className="rounded-full bg-secondary px-3 py-1.5 text-sm"
        >
          {a}
        </li>
      ))}
    </ul>
  </Section>
)}

      <CtaBand service={s.slug} ambulance={amb} title={`Book ${s.name.toLowerCase()} in Patna`} />
    </>
  );
}

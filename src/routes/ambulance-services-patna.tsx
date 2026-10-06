import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/ambulance.jpg";
import { byCategory } from "@/data/services";
import { DISCLAIMER, WA_AMBULANCE } from "@/lib/site";
import { Breadcrumbs, breadcrumbLd, pageMeta } from "@/components/site/Breadcrumbs";
import { BookButton, CallButton, CtaBand, WhatsAppButton } from "@/components/site/Cta";
import { ServiceCard } from "@/components/site/ServiceCard";
import { FaqList, faqLd } from "@/components/site/FaqList";

const faqs = [
  { q: "How can I book an ambulance in Patna?", a: "Call +91 9771779715 or send a WhatsApp message with the pickup location, destination and patient's condition." },
  { q: "Do you provide road, train and air ambulance?", a: "Yes. We arrange road ambulances and help coordinate train and air ambulance transfers, subject to availability." },
  { q: "Which option should I choose?", a: "It depends on distance, urgency and the patient's condition. The treating doctor's advice should guide the choice; our team can explain the options." },
  { q: "What should I do in a life-threatening emergency?", a: "Call us and the national emergency number 112. Do not delay taking the patient to the nearest hospital." },
];

export const Route = createFileRoute("/ambulance-services-patna")({
  head: () => ({
    ...pageMeta("Ambulance Services in Patna | Road, Train & Air – Life Save", "Road, train and air ambulance services from Patna for emergencies, hospital transfers and long-distance patient transport. Call +91 9771779715.", "/ambulance-services-patna"),
    scripts: [faqLd(faqs), breadcrumbLd([{ label: "Ambulance Services" }], "/ambulance-services-patna")],
  }),
  component: AmbulancePage,
});

function AmbulancePage() {
  return (
    <>
      <section className="bg-ink text-ink-foreground">
        <div className="container-site grid gap-10 py-10 lg:grid-cols-2 lg:items-center lg:py-16">
          <div className="[&_nav_*]:text-ink-foreground/80">
            <Breadcrumbs items={[{ label: "Ambulance Services" }]} />
            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">Ambulance Services in Patna</h1>
            <p className="mt-5 text-lg text-ink-foreground/80">Road, train and air ambulance support for emergencies, hospital transfers, discharge to home and long-distance patient movement.</p>
            <div className="mt-8 flex flex-wrap gap-3"><CallButton label="Call for Ambulance" /><WhatsAppButton message={WA_AMBULANCE} /><BookButton service="ambulance-services-patna" label="Book Ambulance" /></div>
          </div>
          <img src={img} alt="Ambulance and paramedic in Patna" width={1408} height={1008} className="aspect-[4/3] w-full rounded-3xl object-cover" />
        </div>
      </section>
      <section className="py-14">
        <div className="container-site">
          <h2 className="text-2xl font-bold md:text-3xl">Choose a transport option</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">{byCategory("ambulance").map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
          <p className="mt-8 rounded-2xl border border-emergency/30 bg-emergency/5 p-5 text-sm text-muted-foreground">{DISCLAIMER}</p>
        </div>
      </section>
      <FaqList faqs={faqs} />
      <section className="bg-secondary/60 py-12">
        <div className="container-site">
          <h2 className="text-xl font-bold">Related care</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {[["icu-setup-critical-care-at-home", "ICU Care at Home"], ["doctor-visit-at-home-patna", "Doctor Visit"], ["home-nursing-care-patna", "Nursing Care"], ["patient-care-at-home", "Patient Care"]].map(([s, l]) => (
              <li key={s}><a href={`/${s}`} className="inline-block rounded-full border bg-card px-4 py-2 text-sm font-semibold text-primary">{l}</a></li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand ambulance title="Need patient transport?" text="Share the pickup, destination and patient condition — we will explain what can be arranged." />
    </>
  );
}

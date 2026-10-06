import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/home-icu.jpg";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { CtaBand } from "@/components/site/Cta";
import { FaqList, faqLd } from "@/components/site/FaqList";

const faqs = [
  { q: "Is Life Save Home Care a hospital?", a: "No. We are a home healthcare and patient-support provider. We bring care to the patient's home and help coordinate ambulance transport." },
  { q: "Where are you located?", a: `Our office is at ${SITE.addressLine1}, Patna-${SITE.postalCode}, ${SITE.addressLine2}.` },
  { q: "How do you protect patient privacy?", a: "We only ask for the information needed to arrange care and do not share it beyond what is required to deliver the service." },
];

export const Route = createFileRoute("/about-us")({
  head: () => ({
    ...pageMeta("About Life Save Home Care | Home Healthcare in Patna", "Learn about Life Save Home Care — a Patna-based home healthcare and ambulance support provider serving 500+ families with compassionate care at home.", "/about-us"),
    scripts: [faqLd(faqs)],
  }),
  component: About,
});

const blocks = [
  ["Who we are", "Life Save Home Care is a home healthcare provider based in Kankarbagh, Patna. We help families arrange ICU setups, nursing care, doctor consultations, physiotherapy and blood tests at home, as well as road ambulance including ALS, train ambulance and air ambulance transfers."],
  ["Our mission", "To make dependable, respectful healthcare support available at home, so patients can recover in familiar surroundings with their families close by."],
  ["Our vision", "To be the first call Patna families make when someone at home needs care — and to grow carefully to serve more of Bihar."],
  ["Why home healthcare matters", "Many patients recover more comfortably at home. Home care can reduce repeated travel for elderly and bedridden patients and lets families stay involved, while hospitals remain essential for emergencies and intensive treatment."],
  ["Our approach to patient care", "We start by listening — to the family and to the treating doctor's advice. We then suggest a care plan, coordinate staff and equipment, and keep the family updated."],
  ["Quality, safety & privacy", "We follow the treating doctor's guidance, keep clear care records and escalate quickly if a patient's condition changes. Patient information is used only to deliver care."],
];

function About() {
  return (
    <>
      <PageHeader crumb="About Us" title="Caring for Patna families at home" intro="Qualified medical staff, 24/7 availability and more than 500 families served." />
      <section className="py-14">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <img src={img} alt="Home ICU care set up in a family bedroom" width={1408} height={1008} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover lg:sticky lg:top-28" />
          <div className="space-y-8">
            {blocks.map(([h, p]) => (
              <div key={h}>
                <h2 className="text-2xl font-bold">{h}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p}</p>
              </div>
            ))}
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="text-xl font-bold">Contact information</h2>
              <p className="mt-3 text-muted-foreground">{SITE.addressLine1}, Patna-{SITE.postalCode} · {SITE.addressLine2}</p>
              <p className="mt-1"><a href={SITE.phoneTel} className="font-semibold text-primary">{SITE.phoneDisplay}</a> · <a href={`mailto:${SITE.email}`} className="break-all text-primary">{SITE.email}</a></p>
            </div>
          </div>
        </div>
      </section>
      <FaqList faqs={faqs} />
      <CtaBand />
    </>
  );
}

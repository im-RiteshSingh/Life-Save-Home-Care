import nursingBackground from "@/assets/nursing-hero.png";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { AlertTriangle, Check, CheckCircle2, HeartHandshake, Home, MapPin, Stethoscope, UserRound } from "lucide-react";
import hero from "@/assets/hero-home-nursing.jpg";
import { Breadcrumbs, breadcrumbLd, pageMeta } from "@/components/site/Breadcrumbs";
import { FaqList, faqLd } from "@/components/site/FaqList";
import { CallButton, ctaStyles, WhatsAppButton } from "@/components/site/Cta";
import { SITE, localBusinessLd, waLink } from "@/lib/site";

const PATH = "/nursing-care-at-home-patna";
const TITLE = "Home Nursing Services in Patna | Life Save Home Care";
const DESC ="Life Save Home Care provides caring home nursing services in Patna, with trained nurses who support patients with daily medical needs, recovery and comfort at home.";
const WA_MSG = "Hello Life Save Home Care, I would like to enquire about nursing care at home in Patna.";

const faqs = [
  { q: "What is nursing care at home?", a: "It is nursing support delivered at the patient's home — for example help with prescribed medicines, monitoring of basic vital signs, wound care and recovery support — arranged around the patient's needs and their doctor's advice." },
  { q: "Who can receive nursing care at home?", a: "Elderly patients, people recovering after hospital discharge or surgery, patients with limited mobility and bedridden patients may benefit, provided their condition can be safely managed at home." },
  { q: "Can I arrange nursing care after hospital discharge?", a: "Yes. Share the discharge summary and doctor's instructions with our team so we can understand the support needed and discuss availability." },
  { q: "Do you provide post-surgery nursing care at home?", a: "We can discuss nursing support during recovery after surgery, following the instructions given by the treating surgeon or doctor." },
  { q: "Can elderly patients receive nursing care at home?", a: "Yes. We support elderly patients with healthcare-related needs, routine monitoring and day-to-day assistance, based on an assessment of their requirements." },
  { q: "Can you provide nursing support for bedridden patients?", a: "Yes. Support can include positioning, hygiene, feeding assistance where appropriate and regular observation, depending on the patient's condition." },
  { q: "How do I book nursing care in Patna?", a: `Call ${SITE.phoneDisplay}, message us on WhatsApp, or fill in the request form on this page. Our team will contact you to understand the requirement.` },
  { q: "How much does home nursing care cost?", a: "Pricing depends on the patient's requirements, duration of care, type of nursing support, and other care needs. Contact Life Save Home Care for current availability and pricing." },
  { q: "Is home nursing suitable for every patient?", a: "Not every medical condition is suitable for home care. The appropriate care arrangement depends on the patient's condition and clinical requirements." },
  { q: "What should I do in a medical emergency?", a: "Call emergency medical services or go to the nearest appropriate hospital. Home nursing should not be considered a substitute for emergency medical treatment." },
];

export const Route = createFileRoute("/nursing-care-at-home-patna")({
  head: () => {
    const m = pageMeta(TITLE, DESC, PATH);
    return {
      ...m,
      scripts: [
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Service", serviceType: "Nursing care at home", name: "Nursing Care at Home in Patna", provider: localBusinessLd, areaServed: { "@type": "City", name: "Patna" } }) },
        faqLd(faqs),
        breadcrumbLd([{ label: "Services", to: "/services" }, { label: "Nursing Care at Home" }], PATH),
      ],
    };
  },
  component: NursingPage,
});

const glance = [
  [Stethoscope, "Home Nursing Support", "Professional nursing assistance at home."],
  [UserRound, "Patient-Centered Care", "Care plans based on individual patient needs."],
  [Home, "Comfortable Home Environment", "Receive care without unnecessary hospital visits."],
  [MapPin, "Patna-Based Service", "Home healthcare support for patients in Patna."],
] as const;

const types = [
  ["Home Nursing Care", "Nursing support for patients who need healthcare assistance at home."],
  ["Elderly Nursing Care", "Help for elderly patients with health needs, monitoring, mobility and routine care."],
  ["Post-Hospitalization Nursing Care", "Continued nursing assistance after discharge while the patient recovers."],
  ["Post-Surgery Nursing Care", "Suitable nursing support through the recovery period after an operation."],
  ["Bedridden Patient Support", "Regular care and observation for patients with limited mobility."],
  ["Critical Care Nursing Support", "Closer nursing supervision at home, subject to clinical assessment and availability."],
];

const medical = ["Medication-related assistance as prescribed", "Monitoring of basic vital signs", "Wound care support where appropriate", "Post-operative nursing support", "Catheter-related care where clinically appropriate", "Assistance with prescribed treatments", "Observing the patient and reporting changes to family or doctor", "Recovery monitoring"];
const personal = ["Assistance with daily routines", "Mobility assistance", "Hygiene support", "Feeding assistance where appropriate", "Positioning support", "Bedridden patient assistance", "Family communication and updates"];
const who = ["Elderly patients", "Patients recovering after hospitalization", "Post-surgery patients", "Patients with limited mobility", "Bedridden patients", "Patients requiring regular monitoring", "Patients with ongoing healthcare needs", "Families who need extra nursing support at home"];
const why = [
  ["Personalized Care", "Care is planned around the individual patient's needs."],
  ["Home Comfort", "Patients receive support in a familiar environment."],
  ["Family Support", "We help families manage ongoing patient-care responsibilities."],
  ["Convenient Healthcare", "Less travel for patients who can appropriately be cared for at home."],
  ["Professional Approach", "A focus on dignity, safety, clear communication and appropriate care."],
  ["Patna-Based Service", "Life Save Home Care operates from Kankarbagh, Patna."],
];
const steps = [
  ["Contact Life Save Home Care", "Call, WhatsApp or submit the enquiry form."],
  ["Share Patient Requirements", "Tell us about the patient's condition, location and support needed."],
  ["Care Requirement Assessment", "We understand the type and level of nursing assistance required."],
  ["Care Plan & Availability", "We discuss a suitable care arrangement and confirm availability."],
  ["Nursing Support Begins", "Once confirmed, care begins at the patient's home."],
];
const safety = ["Follow prescribed medical instructions", "Keep accurate medication information", "Watch for relevant changes in the patient", "Communicate concerns to the family and doctor", "Escalate emergencies appropriately", "Respect patient dignity and privacy"];
const related = [
  ["/icu-setup-critical-care-at-home", "ICU Setup at Home in Patna"],
  ["/doctor-visit-at-home-patna", "Doctor Consultation at Home"],
  ["/physiotherapy-at-home-patna", "Physiotherapy at Home in Patna"],
  ["/blood-test-at-home-patna", "Blood Test at Home in Patna"],
  ["/road-ambulance-patna", "ALS Ambulance Service in Patna"],
];

function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return <h2 id={id} className="text-2xl font-bold md:text-3xl">{children}</h2>;
}

function NursingPage() {
  return (
    <>
      <section className="border-b bg-card">
        <div className="container-site grid items-center gap-10 py-10 lg:grid-cols-2 lg:py-14">
          <div>
            <Breadcrumbs items={[{ label: "Services", to: "/services" }, { label: "Nursing Care at Home" }]} />
            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">Professional Nursing Care at Home in Patna</h1>
            <p className="mt-4 text-lg text-muted-foreground">Get quality nursing care at home with Life Save Home Care. Our home nursing services in Patna provide personalised patient care, medical assistance, regular health monitoring and recovery support. From post-hospital care to everyday nursing needs, we help patients receive the attention and support they need in the comfort of their own homes.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#request" className={ctaStyles.primary}>Book Nursing Care</a>
              <CallButton label={`Call ${SITE.phoneDisplay}`} />
            </div>
          </div>
          <img src={hero} alt="Nurse caring for an elderly patient at home in Patna" width={1408} height={1008} fetchPriority="high" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift" />
        </div>
      </section>

      <section className="py-12">
        <div className="container-site grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {glance.map(([Icon, t, d]) => (
            <div key={t} className="rounded-2xl border bg-card p-5">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-bold">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      
<section
  className="relative overflow-hidden bg-cover bg-center py-12 md:py-16"
  style={{ backgroundImage: `url(${nursingBackground})` }}
>
  <div className="absolute inset-0 bg-white/35" aria-hidden="true" />

  <div className="container-site relative z-10 max-w-3xl rounded-2xl bg-white/80 p-6 shadow-sm md:p-8">
    <H2>Reliable Nursing Care in the Comfort of Your Home</H2>

    <p className="mt-4 leading-relaxed text-gray-700">
      Recovery can feel easier at home when patients and families have dependable healthcare support. Life Save Home Care arranges nursing care at home in Patna for people who need help after a hospital stay, during recovery from surgery, in older age or with limited mobility.
    </p>

    <p className="mt-4 leading-relaxed text-gray-700">
      Our aim is to make home healthcare comfortable and convenient while keeping each patient's individual needs at the centre of care.
    </p>

    <a href="#request" className={`${ctaStyles.outline} mt-6`}>
      Talk to Our Care Team
    </a>
  </div>
</section>


      <section className="bg-card py-14">
        <div className="container-site">
          <H2>Our Nursing Care Services at Home</H2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {types.map(([t, d]) => (
              <div key={t} className="rounded-2xl border bg-background p-6 transition-shadow hover:shadow-lift">
                <HeartHandshake className="size-6 text-accent" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-site">
          <H2>What Can Our Home Nursing Support Include?</H2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[["Medical / Nursing Support", medical], ["Personal Patient Support", personal]].map(([t, list]) => (
              <div key={t as string} className="rounded-2xl border bg-card p-6">
                <h3 className="text-lg font-bold">{t as string}</h3>
                <ul className="mt-4 space-y-2">
                  {(list as string[]).map((i) => <li key={i} className="flex gap-2 text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Services provided depend on the patient's condition, care plan, and availability of qualified personnel.</p>
        </div>
      </section>

      <section className="bg-card py-14">
        <div className="container-site">
          <H2>Who Can Benefit From Nursing Care at Home?</H2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {who.map((w) => <li key={w} className="rounded-xl border bg-background p-4 font-medium">{w}</li>)}
          </ul>
        </div>
      </section>

      <section className="py-14">
        <div className="container-site">
          <H2>Why Choose Life Save Home Care for Nursing Care?</H2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {why.map(([t, d]) => (
              <div key={t} className="rounded-2xl border bg-card p-6">
                <h3 className="font-bold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-14">
        <div className="container-site">
          <H2>How to Book Nursing Care at Home</H2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(([t, d], i) => (
              <li key={t} className="rounded-2xl border bg-background p-5">
                <span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
                <h3 className="mt-3 font-bold">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-14">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <div>
            <H2>Flexible Home Nursing Support</H2>
            <p className="mt-4 text-muted-foreground">Care can be arranged for a short period or extended over a longer recovery. The duration and hours are discussed with your family and confirmed based on the patient's needs and staff availability.</p>
          </div>
          <div className="rounded-2xl border bg-card p-6">
            <h2 className="text-xl font-bold">Nursing Care or Attendant Support — What Do You Need?</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div><h3 className="font-bold text-primary">Nursing Care</h3><p className="mt-1 text-sm text-muted-foreground">For patients who need healthcare-related nursing support, monitoring, recovery assistance and appropriate clinical care.</p></div>
              <div><h3 className="font-bold text-primary">Attendant Support</h3><p className="mt-1 text-sm text-muted-foreground">For patients who mainly need non-clinical help with daily activities, companionship, mobility and personal routines.</p></div>
            </div>
            <p className="mt-5 text-sm font-semibold">Not sure what type of support you need? <a href={SITE.phoneTel} className="text-primary underline">Call Life Save Home Care</a>.</p>
          </div>
        </div>
      </section>

      <section className="bg-card py-14">
        <div className="container-site max-w-3xl">
          <H2>Patient Safety Comes First</H2>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {safety.map((s) => <li key={s} className="flex gap-2 text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />{s}</li>)}
          </ul>
          <div role="note" className="mt-6 flex gap-3 rounded-2xl border border-emergency/40 bg-emergency/10 p-5">
            <AlertTriangle className="size-6 shrink-0 text-emergency" aria-hidden="true" />
            <p className="font-semibold">For medical emergencies, immediately contact emergency medical services or visit the nearest appropriate hospital.</p>
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} title="Nursing Care at Home — Frequently Asked Questions" />

      <section id="request" className="scroll-mt-28 bg-card py-14">
        <div className="container-site max-w-3xl">
          <H2>Request Nursing Care at Home</H2>
          <p className="mt-2 text-muted-foreground">Your details are sent to our team on WhatsApp only — nothing is stored or shown on this website.</p>
          <NursingForm />
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="container-site flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold md:text-3xl">Need Nursing Care at Home in Patna?</h2>
            <p className="mt-2 text-ink-foreground/80">Talk to Life Save Home Care about your patient's care requirements and available nursing support. Phone: {SITE.phoneDisplay}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CallButton />
            <a href="#request" className={ctaStyles.primary}>Request Nursing Care</a>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-site">
          <H2>Related Home Healthcare Services in Patna</H2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {related.map(([to, l]) => <li key={to}><a href={to} className="block h-full rounded-xl border bg-card p-4 font-semibold text-primary hover:shadow-lift">{l} →</a></li>)}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            <Link to="/" className="underline">Life Save Home Care home</Link> · <Link to="/services" className="underline">All home healthcare services</Link> · <Link to="/contact" className="underline">Contact our Patna team</Link>
          </p>
        </div>
      </section>
    </>
  );
}

const formSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  patientName: z.string().trim().max(80),
  patientAge: z.string().trim().regex(/^\d{0,3}$/, "Age must be a number"),
  location: z.string().trim().min(3, "Please enter the patient's location").max(200),
  careType: z.string().min(1, "Please choose a type of care"),
  duration: z.string().max(60),
  start: z.string().max(20),
  notes: z.string().trim().max(600),
});

const input = "mt-1.5 block min-h-12 w-full rounded-xl border border-input bg-background px-4 text-base focus:border-primary";

function NursingForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [link, setLink] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const r = formSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    const d = r.data;
    const msg = [
      "Hello Life Save Home Care, I would like to request nursing care at home.",
      `Name: ${d.name}`, `Phone: ${d.phone}`,
      d.patientName && `Patient: ${d.patientName}`, d.patientAge && `Age: ${d.patientAge}`,
      `Location: ${d.location}`, `Care type: ${d.careType}`,
      d.duration && `Duration: ${d.duration}`, d.start && `Preferred start: ${d.start}`,
      d.notes && `Notes: ${d.notes}`,
    ].filter(Boolean).join("\n");
    const url = waLink(msg);
    setLink(url);
    window.open(url, "_blank", "noopener");
  }

  if (link) {
    return (
      <div role="status" className="mt-6 rounded-2xl border bg-background p-6 text-center">
        <CheckCircle2 className="mx-auto size-10 text-accent" aria-hidden="true" />
        <p className="mt-3 text-lg font-bold">Your request is ready</p>
        <p className="mt-1 text-muted-foreground">Press Send in WhatsApp to share it with our team. If WhatsApp didn't open, use the button below or call us.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a href={link} target="_blank" rel="noopener noreferrer" className={ctaStyles.whatsapp}>Open WhatsApp</a>
          <CallButton />
        </div>
      </div>
    );
  }

  const f = (name: string, label: string, el: React.ReactNode, full = false) => (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={`n-${name}`} className="text-sm font-semibold">{label}</label>
      {el}
      {errors[name] && <p className="mt-1 text-sm font-medium text-destructive">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
      {f("name", "Full Name *", <input id="n-name" name="name" autoComplete="name" className={input} />)}
      {f("phone", "Phone Number *", <input id="n-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={input} />)}
      {f("patientName", "Patient Name", <input id="n-patientName" name="patientName" className={input} />)}
      {f("patientAge", "Patient Age", <input id="n-patientAge" name="patientAge" inputMode="numeric" className={input} />)}
      {f("location", "Patient Location (area in Patna) *", <input id="n-location" name="location" className={input} />, true)}
      {f("careType", "Type of Care Required *", (
        <select id="n-careType" name="careType" defaultValue="" className={input}>
          <option value="" disabled>Select</option>
          {types.map(([t]) => <option key={t}>{t}</option>)}
          <option>Not sure — need advice</option>
        </select>
      ))}
      {f("duration", "Preferred Care Duration", (
        <select id="n-duration" name="duration" defaultValue="" className={input}>
          <option value="">Select</option>
          <option>Short-duration support</option>
          <option>Extended support</option>
          <option>Need advice</option>
        </select>
      ))}
      {f("start", "Preferred Start Date", <input id="n-start" name="start" type="date" className={input} />)}
      {f("notes", "Additional Requirements", <textarea id="n-notes" name="notes" rows={4} className={`${input} py-3`} />, true)}
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className={ctaStyles.primary}>Request Nursing Care</button>
        <WhatsAppButton message={WA_MSG} />
      </div>
    </form>
  );
}

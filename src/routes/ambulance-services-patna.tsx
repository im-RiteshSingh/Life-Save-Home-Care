
import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/ambulance.jpg";
import { byCategory } from "@/data/services";
import { DISCLAIMER, WA_AMBULANCE } from "@/lib/site";
import { Breadcrumbs, breadcrumbLd, pageMeta } from "@/components/site/Breadcrumbs";
import { BookButton, CallButton, CtaBand, WhatsAppButton } from "@/components/site/Cta";
import { ServiceCard } from "@/components/site/ServiceCard";
import { FaqList, faqLd } from "@/components/site/FaqList";

const faqs = [
  {
    q: "How can I book an ambulance in Patna?",
    a: "Call +91 9771779715 or send a WhatsApp message with the pickup location, destination, patient's current condition and any medical support required. Our team will discuss the available arrangements.",
  },
  {
    q: "What types of ambulance services are available?",
    a: "You can enquire about road ambulance, Advanced Life Support (ALS) ambulance, train ambulance and air ambulance transfers. Availability depends on the patient's condition, destination and required arrangements.",
  },
  {
    q: "When should I choose a road ambulance?",
    a: "A road ambulance may be suitable for local hospital transfers, hospital discharge and other patient transport needs. The appropriate vehicle and medical support depend on the patient's condition and the journey.",
  },
  {
    q: "Can I arrange train or air ambulance from Patna?",
    a: "You can contact Life Save Home Care to discuss train or air ambulance transfers. Arrangements depend on medical suitability, route, travel requirements and availability. The treating doctor should assess whether the patient can travel.",
  },
  {
    q: "Do you provide ALS ambulance service in Patna?",
    a: "You can enquire about Advanced Life Support ambulance arrangements. Tell our team about the patient's condition and the medical support required so availability can be confirmed.",
  },
  {
    q: "What information is needed to arrange an ambulance?",
    a: "Please share the pickup location, destination, patient's condition, preferred transfer time and whether oxygen, a stretcher or other medical support is required.",
  },
  {
    q: "What should I do in a life-threatening emergency?",
    a: "Call India's emergency number 112 or seek immediate emergency medical assistance. Do not delay urgent hospital care while waiting to arrange a non-emergency transfer.",
  },
];

export const Route = createFileRoute("/ambulance-services-patna")({
  head: () => ({
    ...pageMeta(
      "Ambulance Services in Patna | Road, Train & Air Ambulance",
      "Enquire about road ambulance, ALS ambulance, train ambulance and air ambulance services in Patna with Life Save Home Care. Call +91 9771779715 to discuss patient transfer arrangements.",
      "/ambulance-services-patna"
    ),
    scripts: [
      faqLd(faqs),
      breadcrumbLd([{ label: "Ambulance Services" }], "/ambulance-services-patna"),
    ],
  }),
  component: AmbulancePage,
});

function AmbulancePage() {
  return (
    <>
      <section className="bg-ink text-ink-foreground">
        <div className="container-site grid gap-8 py-10 sm:gap-10 sm:py-12 lg:grid-cols-2 lg:items-center lg:py-16">
          <div className="[&_nav_*]:text-ink-foreground/80">
            <Breadcrumbs items={[{ label: "Ambulance Services" }]} />

            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Ambulance Services in Patna – Road, Train & Air Transfers
            </h1>

            <p className="mt-5 text-base leading-7 text-ink-foreground/90 sm:text-lg">
              Life Save Home Care helps families enquire about road ambulance, Advanced Life Support (ALS)
              ambulance, train ambulance and air ambulance transfers. Share the
              patient's current location, destination and medical requirements
              so our team can discuss suitable arrangements and confirm
              availability.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CallButton label="Call for Ambulance" />
              <WhatsAppButton message={WA_AMBULANCE} />
              <BookButton
                service="ambulance-services-patna"
                label="Enquire About Ambulance"
              />
            </div>

            <p className="mt-4 text-sm leading-6 text-ink-foreground/80">
              For emergencies, seek immediate medical assistance. Transfer
              arrangements depend on the patient's condition and availability.
            </p>
          </div>

          <img
            src={img}
            alt="Road ambulance for patient transport in Patna"
            width={1408}
            height={1008}
            loading="eager"
            className="aspect-[4/3] w-full rounded-2xl object-cover sm:rounded-3xl"
          />
        </div>
      </section>

      <section className="py-12 sm:py-14">
        <div className="container-site">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold leading-tight md:text-3xl">
              Road, Train & Air Ambulance Services in Patna
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              Every patient transfer has different requirements. The distance,
              urgency, patient's medical condition and advice from the treating
              doctor help determine the appropriate transport option. Explore
              our ambulance services below and contact our team to discuss the
              arrangements.
            </p>
          </div>

         <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
  {byCategory("ambulance").map((s) => (
    <ServiceCard key={s.slug} s={s} showImage />
  ))}
</div>
          <div className="mt-8 rounded-2xl border border-emergency/30 bg-emergency/5 p-4 text-sm leading-6 text-muted-foreground sm:p-5">
            {DISCLAIMER}
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-12 sm:py-14">
        <div className="container-site">
          <h2 className="text-2xl font-bold md:text-3xl">
            How to Arrange an Ambulance
          </h2>

          <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">
            Contact Life Save Home Care with the patient's details. Our team
            can discuss the journey, the required support and which transfer
            options may be available.
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "1. Contact Our Team",
                text: "Call or WhatsApp to explain the transfer requirement.",
              },
              {
                title: "2. Share Patient Details",
                text: "Provide the pickup location, destination and current condition.",
              },
              {
                title: "3. Confirm Arrangements",
                text: "Discuss the transport option, medical support, availability and charges.",
              },
              {
                title: "4. Prepare for Transfer",
                text: "Keep medical reports and prescriptions ready and follow the treating doctor's advice.",
              },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border bg-card p-5"
              >
                <h3 className="font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} />

      <section className="bg-secondary/60 py-12">
        <div className="container-site">
          <h2 className="text-xl font-bold">Related Care Services</h2>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            You can also enquire about home care and nursing support for
            patients who need assistance before or after a hospital transfer.
          </p>

          <ul className="mt-4 flex flex-wrap gap-3">
            {[
              ["icu-setup-critical-care-at-home", "ICU Setup at Home"],
              ["doctor-visit-at-home-patna", "Doctor Consultation at Home"],
              ["nursing-care-at-home-patna", "Nursing Care at Home"],
            ].map(([s, l]) => (
              <li key={s}>
                <a
                  href={`/${s}`}
                  className="inline-block rounded-full border bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        ambulance
        title="Need Help Arranging Patient Transport?"
        text="Share the pickup location, destination and patient's condition with our team to discuss available ambulance transfer options."
      />
    </>
  );
}

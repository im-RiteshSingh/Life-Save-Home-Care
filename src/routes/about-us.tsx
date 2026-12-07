
import aboutBanner from "@/assets/about-us-banner.png";
import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/home-icu.jpg";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { CtaBand } from "@/components/site/Cta";
import { FaqList, faqLd } from "@/components/site/FaqList";

const faqs = [
  {
    q: "Is Life Save Home Care a hospital?",
    a: "No. Life Save Home Care helps families arrange home healthcare services and patient transportation. Depending on the patient's needs, we coordinate services such as home nursing, ICU setup, doctor consultations, physiotherapy, diagnostic sample collection and ambulance transfers. Hospital care may still be necessary for emergencies and conditions requiring admission.",
  },
  {
    q: "Which services does Life Save Home Care provide?",
    a: "Our services include ICU setup at home, nursing care at home, doctor consultation at home, physiotherapy at home, blood test collection at home, ALS ambulance service, road ambulance, train ambulance and air ambulance arrangements, subject to availability and patient requirements.",
  },
  {
    q: "Where are you located?",
    a: `Our office is located at ${SITE.addressLine1}, Patna-${SITE.postalCode}, ${SITE.addressLine2}. Contact our team to enquire about service availability in your area.`,
  },
  {
    q: "How do I arrange home healthcare services?",
    a: "Contact our team and explain the patient's condition and care requirements. We can discuss the appropriate service, availability and arrangements. Please keep the treating doctor's advice and relevant medical information available when making an enquiry.",
  },
  {
    q: "How do you protect patient privacy?",
    a: "We aim to handle patient information respectfully and confidentially. Information should be collected and used only as necessary to coordinate the requested service and shared only where required for care delivery or other applicable legal obligations.",
  },
];

export const Route = createFileRoute("/about-us")({
  head: () => ({
    ...pageMeta(
      "About Us | Home Healthcare Services in Patna",
      "Life Save Home Care provides home healthcare services in Patna, including home nursing, elderly care, ICU setup, physiotherapy and personalised patient care at home.",
      "/about-us"
    ),
    scripts: [faqLd(faqs)],
  }),
  component: About,
});

const blocks = [
  [
    "Who We Are",
    "Life Save Home Care is a home healthcare and patient-support provider based in Patna, Bihar. We help families explore and arrange healthcare services that meet their needs, including ICU setup at home, nursing care, doctor consultations, physiotherapy and blood sample collection. We also assist with patient transportation through road ambulance, ALS ambulance, train ambulance and air ambulance arrangements, depending on availability and individual requirements.",
  ],
  [
    "Our Mission",
    "Our mission is to make healthcare support more accessible and convenient for patients and their families. We aim to connect families with appropriate home healthcare services and patient transportation while prioritising dignity, comfort, clear communication and the patient's individual needs.",
  ],
  [
    "Our Vision",
    "Our vision is to become a trusted healthcare support provider for families in Patna and across Bihar. We strive to help patients and caregivers navigate care arrangements with greater confidence, compassion and convenience.",
  ],
  [
    "Healthcare Support at Home",
    "Receiving appropriate care at home can make daily life easier for patients who have difficulty travelling, including older adults, people with limited mobility and patients recovering after hospital treatment. Depending on the patient's condition, home healthcare may include nursing support, prescribed rehabilitation, medical consultations, diagnostic sample collection or suitable equipment arrangements. Patients who need emergency treatment or hospital-level monitoring should receive care at an appropriate medical facility.",
  ],
  [
    "Our Healthcare Services",
    "We help families enquire about a range of healthcare services. These include home nursing for ongoing patient support, home ICU equipment arrangements when clinically appropriate, doctor consultations, physiotherapy and blood tests at home. For patient transfers, we also help families enquire about road, ALS, train and air ambulance options. The suitable service depends on the patient's medical needs, professional advice, route and service availability.",
  ],
  [
    "Our Approach to Patient Care",
    "Every patient's needs are different. We begin by understanding the family's requirements and any relevant instructions from the treating doctor. We then discuss suitable service options, availability and the arrangements required. Our aim is to communicate clearly with patients and caregivers so they can make informed decisions about the support they need.",
  ],
  [
    "Safety, Dignity and Privacy",
    "Patient safety and dignity should guide every care decision. We encourage families to share relevant medical instructions and to seek qualified medical advice when deciding which service is appropriate. Patient information should be handled carefully and confidentially. If a patient's condition becomes urgent or deteriorates, immediate medical assessment and emergency services may be required.",
  ],
];

function About() {
  return (
    <>
     <section
  className="relative isolate overflow-hidden bg-cover bg-no-repeat
    bg-[position:60%_center]
    sm:bg-center
    py-16 sm:py-24 lg:py-28"
  style={{
    backgroundImage: `url(${aboutBanner})`,
  }}
>
  <div className="absolute inset-0 -z-10 bg-white/35" />

  <div className="container-site relative">
    <div className="max-w-2xl">
      <p className="mb-4 font-semibold text-primary">
        About Us
      </p>

      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
        Compassionate Healthcare Support for Your Family
      </h1>

      <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
        Explore home healthcare and patient transportation
        services designed around individual needs, comfort
        and family support.
      </p>
    </div>
  </div>
</section>

      <section className="py-14">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <img
            src={img}
            alt="Home ICU equipment arranged in a patient's room"
            width={1408}
            height={1008}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover lg:sticky lg:top-28"
          />

          <div className="space-y-8">
            {blocks.map(([h, p]) => (
              <div key={h}>
                <h2 className="text-2xl font-bold">{h}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {p}
                </p>
              </div>
            ))}

            <div className="rounded-2xl border bg-card p-6">
              <h2 className="text-xl font-bold">Contact Information</h2>

              <p className="mt-3 text-muted-foreground">
                {SITE.addressLine1}, Patna-{SITE.postalCode} ·{" "}
                {SITE.addressLine2}
              </p>

              <p className="mt-1">
                <a
                  href={SITE.phoneTel}
                  className="font-semibold text-primary"
                >
                  {SITE.phoneDisplay}
                </a>{" "}
                ·{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all text-primary"
                >
                  {SITE.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqList faqs={faqs} />

      <CtaBand />
    </>
  );
}
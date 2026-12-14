
import {
  Activity,
  Ambulance,
  ClipboardList,
  HeartPulse,
  Home,
  MapPin,
  Plane,
  Stethoscope,
  Train,
} from "lucide-react";

import type { LocationData } from "@/data/locations";
import { DISCLAIMER, SITE } from "@/lib/site";

import { Breadcrumbs } from "./Breadcrumbs";
import {
  BookButton,
  CallButton,
  WhatsAppButton,
} from "./Cta";

type LocationPageProps = {
  location: LocationData;
};

const homeHealthcareServices = [
  {
    title: "Home Nursing Care",
    description:
      "Enquire about nursing assistance for patients who need care and support at home.",
    icon: HeartPulse,
  },
  {
    title: "ICU Setup at Home",
    description:
      "Discuss home ICU arrangements based on the patient's condition and medical requirements.",
    icon: Activity,
  },
  {
    title: "Doctor Visit at Home",
    description:
      "Enquire about doctor consultation arrangements at home, subject to availability.",
    icon: Stethoscope,
  },
  {
    title: "Physiotherapy at Home",
    description:
      "Ask about physiotherapy support for patients who require rehabilitation at home.",
    icon: Activity,
  },
  {
    title: "Elderly Care",
    description:
      "Discuss care and assistance requirements for elderly family members.",
    icon: Home,
  },
  {
    title: "Specialized Patient Care",
    description:
      "Enquire about nursing and care arrangements for patients with specific healthcare needs.",
    icon: HeartPulse,
  },
];

const ambulanceServices = [
  {
    title: "Road Ambulance",
    description:
      "Enquire about road ambulance arrangements for local and long-distance patient transportation.",
    icon: Ambulance,
  },
  {
    title: "Train Ambulance",
    description:
      "Discuss train ambulance arrangements for patients who require intercity or long-distance transfers.",
    icon: Train,
  },
  {
    title: "Air Ambulance",
    description:
      "Enquire about air ambulance arrangements for suitable patient transfers.",
    icon: Plane,
  },
];

export function LocationPage({ location }: LocationPageProps) {
  const city = location.city;

  const homeMessage =
    `Hello Life Save Home Care, I would like to enquire about home healthcare services in ${city}. Please confirm availability.`;

  const ambulanceMessage =
    `Hello Life Save Home Care, I would like to enquire about ambulance services involving ${city}. Please confirm availability.`;


  const locationFaqs = [
    {
      question: `Do you provide home healthcare services in ${city}?`,
      answer: `You can contact Life Save Home Care to enquire about home healthcare arrangements in ${city}. Our team reviews each enquiry and confirms service availability individually.`,
    },
    {
      question: `Can I enquire about nursing care at home in ${city}?`,
      answer: `Yes. You can share the patient's care requirements and location with our team to enquire about home nursing assistance and suitable arrangements.`,
    },
    {
      question: `Can I enquire about ambulance services in ${city}?`,
      answer: `You can enquire about road, train and air ambulance arrangements involving ${city}. Transport suitability, route and availability must be confirmed.`,
    },
    {
      question: `Does Life Save Home Care have an office in ${city}?`,
      answer: `Life Save Home Care is based in Kankarbagh, Patna, Bihar. This location page provides information for families enquiring about services involving ${city}; it does not indicate a separate local office.`,
    },
    {
      question: `How can I confirm service availability in ${city}?`,
      answer: `Call or WhatsApp our team with the patient's location and requirements. Our team will review your enquiry and confirm the available arrangements.`,
    },
  ];

  return (
    <>
      {/* Breadcrumbs */}
      <div className="container-site pt-6">
        <Breadcrumbs
          items={[
            { label: "Service Areas", to: "/service-areas" },
            { label: `Home Healthcare Services in ${city}` },
          ]}
        />
      </div>

      {/* Main Hero */}
      <section className="bg-primary-soft">
        <div className="container-site grid gap-10 py-14 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-semibold text-primary">
              <MapPin className="size-4" />
              {city}, Bihar
            </div>

            <h1 className="text-3xl font-bold leading-tight text-foreground md:text-5xl">
              Home Healthcare Services in {city}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              {location.intro}
            </p>

            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              {location.availabilityNote}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <CallButton label="Call Now" />

              <WhatsAppButton
                message={homeMessage}
                label="Home Care Enquiry"
              />
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-7 shadow-sm md:p-9">
            <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Home className="size-7" />
            </div>

            <h2 className="text-2xl font-bold">
              Healthcare Support for Families
            </h2>

            <p className="mt-3 leading-7 text-muted-foreground">
              Discuss your patient's requirements with Life Save Home Care.
              Our team can help you enquire about suitable healthcare
              arrangements and confirm availability.
            </p>

            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                Based in {SITE.city}, Bihar
              </p>

              <p className="flex items-start gap-2">
                <ClipboardList className="mt-0.5 size-4 shrink-0 text-primary" />
                Enquiry and coordination for individual requirements
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Home Healthcare Services */}
      <section className="container-site py-14 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold md:text-3xl">
            Home Healthcare Services in {city}
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            Families can enquire about different home healthcare
            requirements. The appropriate arrangements depend on the
            patient's needs and confirmed service availability.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeHealthcareServices.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </div>

                <h3 className="text-lg font-bold">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-9 text-center">
          <WhatsAppButton
            message={homeMessage}
            label={`Enquire About Home Care in ${city}`}
          />
        </div>
      </section>

      {/* Ambulance Services */}
      <section className="bg-muted/40 py-14 md:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-emergency/10 text-emergency">
              <Ambulance className="size-7" />
            </div>

            <h2 className="text-2xl font-bold md:text-3xl">
              Ambulance Services in {city}
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              {location.ambulanceIntro}
            </p>

            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Ambulance arrangements depend on the patient's medical
              requirements, route, transport suitability and confirmed
              availability.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ambulanceServices.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-emergency/10 text-emergency">
                    <Icon className="size-6" />
                  </div>

                  <h3 className="text-lg font-bold">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-9 text-center">
            <WhatsAppButton
              message={ambulanceMessage}
              label={`Ambulance Enquiry for ${city}`}
            />
          </div>
        </div>
      </section>

      {/* Coverage Information */}
      <section className="container-site py-14 md:py-20">
        <div className="mx-auto max-w-4xl rounded-3xl border border-border bg-card p-7 md:p-10">
          <h2 className="text-2xl font-bold">
            Service Enquiries in {city}
          </h2>

         
        <p className="mt-4 leading-8 text-muted-foreground">
        Life Save Home Care is based in Kankarbagh, Patna, Bihar.
        Our confirmed operational service coverage is currently in
        Patna. Families in {city} can contact our team to discuss
        their home healthcare or ambulance requirements.
        </p>


          <p className="mt-4 leading-8 text-muted-foreground">
            We review enquiries individually. Service availability,
            location coverage, professional arrangements and the
            appropriate next steps are confirmed with the team.
          </p>

          <div className="mt-6 rounded-xl bg-primary-soft p-5">
            <p className="text-sm leading-7 text-foreground">
              {location.availabilityNote}
            </p>
          </div>
        </div>
      </section>

      {/* How to Enquire */}
      <section className="bg-muted/40 py-14 md:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold md:text-3xl">
              How to Enquire About Services in {city}
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              Share your requirements with our team so that we can
              review your enquiry and discuss the next steps.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            {[
  {
    title: "Share Your Location",
    text: `Tell us your city, locality and PIN code so our team can understand where the service is required in or around ${city}.`,
  },
  {
    title: "Explain the Patient's Requirements",
    text: "Describe whether you need home nursing, doctor consultation, ICU arrangements, physiotherapy or patient transportation.",
  },
  {
    title: "Discuss Suitable Arrangements",
    text: "Our team will review the enquiry, understand the requirements and discuss whether suitable arrangements can be explored.",
  },
  {
    title: "Confirm Availability",
    text: "Proceed only after the service location, professional arrangements and availability have been confirmed.",
  },
]
            .map((step, index) => (
              <div
                key={step.title}
                className="flex gap-4 rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {index + 1}
                </div>

                <div>
                  <h3 className="font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Frequently Asked Questions */}
      <section className="container-site py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 className="text-2xl font-bold md:text-3xl">
              Frequently Asked Questions About Home Healthcare in {city}
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              Common questions about home healthcare and ambulance enquiries.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            {locationFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-border bg-card p-5"
              >
                <summary className="cursor-pointer font-semibold text-foreground">
                  {faq.question}
                </summary>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>


      {/* Final CTA */}
      <section className="bg-ink py-12 text-ink-foreground md:py-16">
        <div className="container-site text-center">
          <h2 className="text-2xl font-bold md:text-3xl">
            Need Home Healthcare Assistance in {city}?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-ink-foreground/80">
            Contact Life Save Home Care to discuss home healthcare
            or ambulance requirements involving {city}.
            Our team can help you enquire and confirm availability.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <CallButton />

            <WhatsAppButton
              message={homeMessage}
              label="Home Healthcare Enquiry"
            />

            <WhatsAppButton
              message={ambulanceMessage}
              label="Ambulance Enquiry"
            />
          </div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <section className="container-site py-8">
        <p className="text-xs leading-6 text-muted-foreground">
          {DISCLAIMER}
        </p>
      </section>
    </>
  );
}


import contactBackground from "@/assets/contact-background.png";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { CallButton, WhatsAppButton } from "@/components/site/Cta";
import { BookingForm } from "@/components/site/BookingForm";
import { FaqList, faqLd } from "@/components/site/FaqList";

const faqs = [
  {
    q: "How can I contact Life Save Home Care?",
    a: `Call or WhatsApp ${SITE.phoneDisplay}, email ${SITE.email}, or visit our office in Kankarbagh, Patna.`,
  },
  {
    q: "What healthcare services can I enquire about?",
    a: "You can enquire about nursing care at home, ICU setup at home, doctor consultations, physiotherapy, blood sample collection, and road, train and air ambulance services.",
  },
  {
    q: "Can I enquire about ambulance services?",
    a: "Yes. Share the patient's current location, destination and transfer requirements with our team. Availability, medical support and arrangements must be confirmed before booking.",
  },
  {
    q: "How quickly can a service be arranged?",
    a: "Arrangement times depend on the service, location, staff or vehicle availability and the patient's needs. Contact our team to discuss your requirements and confirm availability.",
  },
  {
    q: "Where is your office located?",
    a: `Our office is in Kankarbagh, Patna. You can view the address on this page and open the map for directions.`,
  },
];

export const Route = createFileRoute("/contact")({
  head: () => ({
    ...pageMeta(
      "Contact Life Save Home Care | Patna",
      "Contact Life Save Home Care in Patna for home nursing, ICU setup, doctor consultations, physiotherapy, blood sample collection and ambulance service enquiries.",
      "/contact"
    ),
    scripts: [faqLd(faqs)],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      {/* Contact page background banner */}
      <section
        className="relative min-h-[320px] w-full overflow-hidden bg-cover bg-center bg-no-repeat sm:min-h-[400px] lg:min-h-[480px] xl:min-h-[520px]"
        style={{
          backgroundImage: `url(${contactBackground})`,
          backgroundPosition: "center center",
        }}
      >
        <div className="absolute inset-0 bg-white/10" />

        <div className="container-site relative flex min-h-[320px] items-center py-16 sm:min-h-[400px] sm:py-20 lg:min-h-[480px] xl:min-h-[520px]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-teal-700">
              Contact Us
            </p>

            <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Get in Touch with Life Save Home Care
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              Looking for home healthcare or ambulance assistance? Contact
              our team to discuss your requirements, ask questions and enquire
              about available services.
            </p>
          </div>
        </div>
      </section>

      {/* Contact details and booking form */}
      <section className="py-12 sm:py-14 lg:py-16">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
          <div className="space-y-4">
            <a
              href={SITE.phoneTel}
              className="flex items-start gap-4 rounded-2xl border bg-card p-5 transition hover:border-primary"
            >
              <Phone
                className="size-6 shrink-0 text-emergency"
                aria-hidden="true"
              />
              <span>
                <span className="block text-sm text-muted-foreground">
                  Call Us
                </span>
                <span className="text-lg font-bold">
                  {SITE.phoneDisplay}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  Call to enquire about services and availability.
                </span>
              </span>
            </a>

            <a
              href={`mailto:${SITE.email}`}
              className="flex items-start gap-4 rounded-2xl border bg-card p-5 transition hover:border-primary"
            >
              <Mail
                className="size-6 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">
                  Email Us
                </span>
                <span className="block break-all font-bold">
                  {SITE.email}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  Send us your questions or service requirements.
                </span>
              </span>
            </a>

            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-2xl border bg-card p-5 transition hover:border-primary"
            >
              <MapPin
                className="size-6 shrink-0 text-teal"
                aria-hidden="true"
              />
              <span>
                <span className="block text-sm text-muted-foreground">
                  Visit Our Office
                </span>
                <span className="font-bold">
                  {SITE.addressLine1}, Patna-{SITE.postalCode}
                </span>
                <span className="block text-sm text-muted-foreground">
                  {SITE.addressLine2}
                </span>
                <span className="mt-1 block text-sm text-primary">
                  View directions on map
                </span>
              </span>
            </a>

            <div className="flex flex-wrap gap-3 pt-2">
              <CallButton />
              <WhatsAppButton />
            </div>

            <iframe
              title="Map to Life Save Home Care"
              src={SITE.mapsEmbed}
              loading="lazy"
              className="mt-4 h-64 w-full rounded-2xl border"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="min-w-0 rounded-2xl border bg-card p-5 sm:p-7 lg:p-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
              We're Here to Help
            </p>

            <h2 className="mb-3 text-2xl font-bold sm:text-3xl">
              How Can We Help You?
            </h2>

            <p className="mb-6 leading-relaxed text-muted-foreground">
              Share your healthcare or patient transfer requirements below.
              Our team will review your enquiry and discuss the next steps
              with you.
            </p>

            <BookingForm />
          </div>
        </div>
      </section>

      {/* Frequently asked questions */}
      <section className="bg-secondary/30 py-12 sm:py-14">
        <div className="container-site">
          <div className="mb-8 max-w-2xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
              Need More Information?
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Find answers to common questions about contacting our team and
              enquiring about healthcare and ambulance services.
            </p>
          </div>

          <FaqList faqs={faqs} />
        </div>
      </section>
    </>
  );
}

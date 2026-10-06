import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { CallButton, WhatsAppButton } from "@/components/site/Cta";
import { BookingForm } from "@/components/site/BookingForm";
import { FaqList, faqLd } from "@/components/site/FaqList";

const faqs = [
  { q: "How do I contact Life Save Home Care?", a: `Call or WhatsApp ${SITE.phoneDisplay}, email ${SITE.email}, or visit our office in Kankarbagh, Patna.` },
  { q: "How quickly can services be arranged?", a: "It depends on the service, location and staff availability. Contact us as early as possible and we will tell you what can be arranged." },
];

export const Route = createFileRoute("/contact")({
  head: () => ({
    ...pageMeta("Contact Life Save Home Care | Patna", `Call ${SITE.phoneDisplay}, WhatsApp or visit Life Save Home Care at Kankarbagh, Patna for home healthcare and ambulance support.`, "/contact"),
    scripts: [faqLd(faqs)],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHeader crumb="Contact" title="Contact Life Save Home Care" intro="Call, WhatsApp or send us your requirement — we're here to help." />
      <section className="py-14">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <a href={SITE.phoneTel} className="flex gap-4 rounded-2xl border bg-card p-5 hover:border-primary"><Phone className="size-6 text-emergency" aria-hidden="true" /><span><span className="block text-sm text-muted-foreground">Phone (24/7)</span><span className="text-lg font-bold">{SITE.phoneDisplay}</span></span></a>
            <a href={`mailto:${SITE.email}`} className="flex gap-4 rounded-2xl border bg-card p-5 hover:border-primary"><Mail className="size-6 text-primary" aria-hidden="true" /><span className="min-w-0"><span className="block text-sm text-muted-foreground">Email</span><span className="block break-all font-bold">{SITE.email}</span></span></a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-4 rounded-2xl border bg-card p-5 hover:border-primary"><MapPin className="size-6 text-teal" aria-hidden="true" /><span><span className="block text-sm text-muted-foreground">Address</span><span className="font-bold">{SITE.addressLine1}, Patna-{SITE.postalCode}</span><span className="block text-sm text-muted-foreground">{SITE.addressLine2}</span></span></a>
            <div className="flex flex-wrap gap-3 pt-2"><CallButton /><WhatsAppButton /></div>
            <iframe title="Map to Life Save Home Care" src={SITE.mapsEmbed} loading="lazy" className="mt-4 h-64 w-full rounded-2xl border" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div>
            <h2 className="mb-4 text-2xl font-bold">Send your requirement</h2>
            <BookingForm />
          </div>
        </div>
      </section>
      <FaqList faqs={faqs} />
    </>
  );
}

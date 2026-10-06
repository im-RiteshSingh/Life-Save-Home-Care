import { createFileRoute } from "@tanstack/react-router";
import { services } from "@/data/services";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { ServiceCard } from "@/components/site/ServiceCard";
import { CtaBand } from "@/components/site/Cta";

export const Route = createFileRoute("/services")({
  head: () => pageMeta(
    "All Home Healthcare & Ambulance Services in Patna | Life Save",
    "ICU setup, nursing care, doctor consultation, physiotherapy, blood tests at home and ALS ambulance service in Patna from Life Save Home Care.",
    "/services",
  ),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHeader crumb="Services" title="Our Services in Patna" intro="Find the right care for your family. Every service is arranged after understanding the patient's needs and the treating doctor's advice." />
        <section className="py-14">
          <div className="container-site">
            <h2 className="text-2xl font-bold md:text-3xl">Healthcare & Ambulance Services</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => <ServiceCard key={s.slug} s={s} />)}
            </div>
          </div>
        </section>
      <CtaBand title="Not sure which service you need?" text="Tell us about the patient and we will help you choose." />
    </>
  );
}

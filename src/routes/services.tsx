import { createFileRoute } from "@tanstack/react-router";
import { byCategory } from "@/data/services";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { ServiceCard } from "@/components/site/ServiceCard";
import { CtaBand } from "@/components/site/Cta";

export const Route = createFileRoute("/services")({
  head: () => pageMeta(
    "All Home Healthcare & Ambulance Services in Patna | Life Save",
    "Home healthcare, specialized patient care and road, train and air ambulance services in Patna. Explore care options with Life Save Home Care.",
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
            <h2 className="text-2xl font-bold md:text-3xl">Home Healthcare Services</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {byCategory("home").map((s) => <ServiceCard key={s.slug} s={s} showImage />)}
            </div>
          </div>
        </section>
      <section className="bg-secondary/60 py-14">
        <div className="container-site">
          <h2 className="text-2xl font-bold md:text-3xl">Ambulance Services</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {byCategory("ambulance").map((s) => <ServiceCard key={s.slug} s={s} showImage />)}
          </div>
        </div>
      </section>
      <section className="py-14">
        <div className="container-site">
          <h2 className="text-2xl font-bold md:text-3xl">Specialized Care at Home</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {byCategory("specialized").map((s) => <ServiceCard key={s.slug} s={s} showImage />)}
          </div>
        </div>
      </section>
      <CtaBand title="Not sure which service you need?" text="Tell us about the patient and we will help you choose." />
    </>
  );
}

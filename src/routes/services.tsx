
import servicesBanner from "@/assets/services-banner.jpg";
import { createFileRoute } from "@tanstack/react-router";
import { byCategory } from "@/data/services";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { ServiceCard } from "@/components/site/ServiceCard";
import { CtaBand } from "@/components/site/Cta";

export const Route = createFileRoute("/services")({
  head: () =>
    pageMeta(
      "Home Healthcare & Ambulance Services in Patna | Life Save Home Care",
      "Explore home nursing, ICU setup, doctor consultations, physiotherapy, blood tests, and road, train and air ambulance services in Patna with Life Save Home Care.",
      "/services",
    ),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>

      <PageHeader
        crumb="Services"
        title="Home Healthcare & Ambulance Services in Patna"
        intro="Explore healthcare services arranged around the needs of patients and their families. From medical support at home to patient transportation, Life Save Home Care helps you explore suitable care options."
        backgroundImage={servicesBanner}
        className="services-page-header"
      />

      {/* Home Healthcare Services */}
      <section className="py-8 sm:py-10 md:py-14">
        <div className="container-site mx-auto w-full px-4 sm:px-6">
          <h2 className="text-xl font-bold leading-tight sm:text-2xl md:text-3xl">
            Home Healthcare Services
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Access healthcare support at home, including nursing care,
            ICU setup, doctor consultations, physiotherapy and blood
            sample collection. Choose services according to the
            patient's needs and the advice of their treating doctor.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {byCategory("home").map((s) => (
              <ServiceCard key={s.slug} s={s} showImage />
            ))}
          </div>
        </div>
      </section>

      {/* Road, Train and Air Ambulance Services */}
      <section className="bg-secondary/60 py-8 sm:py-10 md:py-14">
        <div className="container-site mx-auto w-full px-4 sm:px-6">
          <h2 className="text-xl font-bold leading-tight sm:text-2xl md:text-3xl">
            Road, Train & Air Ambulance Services
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore patient transportation options for different
            medical needs. Road, train and air ambulance arrangements
            depend on the patient's condition, destination, medical
            requirements and service availability. Contact our team
            to discuss your requirements.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {byCategory("ambulance").map((s) => (
              <ServiceCard key={s.slug} s={s} showImage />
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Care */}
      <section className="py-8 sm:py-10 md:py-14">
        <div className="container-site mx-auto w-full px-4 sm:px-6">
          <h2 className="text-xl font-bold leading-tight sm:text-2xl md:text-3xl">
            Specialized Care at Home
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore additional home care services for patients who
            need support with ongoing care, recovery or daily medical
            needs. Service suitability depends on the patient's
            individual requirements.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {byCategory("specialized").map((s) => (
              <ServiceCard key={s.slug} s={s} showImage />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need Help Choosing a Healthcare Service?"
        text="Tell us about the patient's needs, and our team can help you explore the available options."
      />
    </>
  );
}

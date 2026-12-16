import { SERVICE_AREA_LINKS } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { byCategory } from "@/data/services";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { ServiceCard } from "@/components/site/ServiceCard";
import { CtaBand } from "@/components/site/Cta";
import specializedCareBackground from "@/assets/specialized-care-background.jpg";

export const Route = createFileRoute("/specialized-care")({
  head: () =>
    pageMeta(
      "Specialized Care Services at Home in Patna | Life Save Home Care",
      "Explore specialized care services at home in Patna, including tracheostomy, wound dressing, tube feeding, catheter, post-operative and patient care support.",
      "/specialized-care",
    ),
  component: SpecializedCare,
});

function SpecializedCare() {
  const services = byCategory("specialized");

  return (
    <>
      <PageHeader
        crumb="Specialized Care"
        title="Specialized Care Services at Home in Patna"
        intro="Explore specialized home healthcare support for patients with specific medical and ongoing care requirements. Life Save Home Care helps families discuss suitable care arrangements based on the treating doctor's advice and service availability."
        backgroundImage={specializedCareBackground}
      />

      <section className="py-12 lg:py-16">
        <div className="container-site">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="eyebrow">Patient Care Support</p>

            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              Specialized Patient Care at Home
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              Some patients require specific healthcare assistance beyond
              routine home care. This may include support with wound care,
              feeding tubes, catheter care, post-operative recovery and
              other ongoing medical needs. Our team helps families discuss
              their requirements and coordinate appropriate support
              according to the patient's condition and medical advice.
            </p>
          </div>

          <div className="mb-7">
            <h2 className="text-2xl font-bold md:text-3xl">
              Explore Our Specialized Care Services
            </h2>

            <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">
              Explore the specialized care services offered by Life Save
              Home Care in Patna. Select a service to learn more about
              its care requirements and available support.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.slug} s={s} showImage />
            ))}
          </div>

          <div className="mt-10 rounded-2xl border bg-card p-6 sm:p-8">
            <h2 className="text-xl font-bold">
              Care Based on Individual Patient Requirements
            </h2>

            <p className="mt-3 leading-7 text-muted-foreground">
              Every patient's healthcare needs are different. The type of
              support required depends on the patient's medical condition,
              treating doctor's recommendations and the level of assistance
              needed at home. Contact our team to discuss the patient's
              requirements and confirm suitable service arrangements.
            </p>
          </div>
        </div>
      </section>

                  {/* Home Healthcare Service Locations */}
      <section className="bg-primary-soft py-10 sm:py-12 md:py-14">
        <div className="container-site">
          <h2 className="text-2xl font-bold md:text-3xl">
            Specialized Care Enquiries in Different Cities
          </h2>

          <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">
            Explore our home healthcare information and enquiry pages
            for different cities. Contact our team to confirm service
            availability for your location.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {SERVICE_AREA_LINKS.map((area) => (
              <a
                key={area.name}
                href={area.path}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {area.name}
              </a>
            ))}
          </div>
        </div>
      </section>


      <CtaBand
        title="Discuss Your Specialized Care Requirements"
        text="Share the patient's care requirements and treating doctor's advice so our team can discuss suitable support and confirm availability."
      />
    </>
  );
}

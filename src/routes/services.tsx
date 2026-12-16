
import servicesBanner from "@/assets/services-banner.jpg";
import { createFileRoute } from "@tanstack/react-router";
import {
  services as staticServices,
  type Service,
} from "@/data/services";
import { supabase } from "@/lib/supabase";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { ServiceCard } from "@/components/site/ServiceCard";
import { CtaBand } from "@/components/site/Cta";
import { SERVICE_AREA_LINKS } from "@/lib/site";



type ServiceRow = {
  slug: string;
  name: string;
  category: Service["category"];
  content: unknown;
  display_order: number;
};

function isService(value: unknown): value is Service {
  if (!value || typeof value !== "object") return false;

  const item = value as Partial<Service>;

  return (
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.h1 === "string" &&
    typeof item.short === "string" &&
    typeof item.intro === "string" &&
    typeof item.metaTitle === "string" &&
    typeof item.metaDescription === "string" &&
    typeof item.image === "string" &&
    typeof item.category === "string" &&
    Array.isArray(item.whoNeeds) &&
    Array.isArray(item.provides) &&
    Array.isArray(item.faqs) &&
    Array.isArray(item.related)
  );
}

async function getPublicServices(): Promise<Service[]> {
  const { data, error } = await supabase
    .from("services")
    .select("slug, name, category, content, display_order")
    .eq("is_published", true)
    .order("display_order", { ascending: true });

  const mergedServices = new Map<string, Service>();

  // Preserve all existing static services.
  for (const service of staticServices) {
    mergedServices.set(service.slug, service);
  }

  if (error) {
    console.error("Unable to load published services:", error);
    return Array.from(mergedServices.values());
  }

  const rows = (data ?? []) as unknown as ServiceRow[];

  for (const row of rows) {
    if (!isService(row.content)) continue;

    const databaseService: Service = {
      ...row.content,
      slug: row.slug,
      name: row.name,
      category: row.category,
    };

    mergedServices.set(row.slug, databaseService);
  }

  return Array.from(mergedServices.values());
}

export const Route = createFileRoute("/services")({
  loader: getPublicServices,
  head: () =>
    pageMeta(
      "Home Healthcare & Ambulance Services in Patna | Life Save Home Care",
      "Explore home nursing, ICU setup, doctor consultations, physiotherapy, blood tests, and road, train and air ambulance services in Patna with Life Save Home Care.",
      "/services",
    ),
  component: ServicesPage,
});

function ServicesPage() {
  const allServices = Route.useLoaderData();

  const homeServices = allServices.filter(
    (service) => service.category === "home",
  );

  const ambulanceServices = allServices.filter(
    (service) => service.category === "ambulance",
  );

  const specializedServices = allServices.filter(
    (service) => service.category === "specialized",
  );

  return (
    <>
      <PageHeader
        crumb="Services"
        title="Home Healthcare & Ambulance Services in Patna"
        intro="Explore healthcare services arranged around the needs of patients and their families. From medical support at home to patient transportation, Life Save Home Care helps you explore suitable care options."
        backgroundImage={servicesBanner}
        className="services-page-header"
      />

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
            {homeServices.map((s) => (
              <ServiceCard key={s.slug} s={s} showImage />
            ))}
          </div>
        </div>
      </section>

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
            {ambulanceServices.map((s) => (
              <ServiceCard key={s.slug} s={s} showImage />
            ))}
          </div>
        </div>
      </section>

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
            {specializedServices.map((s) => (
              <ServiceCard key={s.slug} s={s} showImage />
            ))}
          </div>
        </div>
      </section>


      {/* Home Healthcare Service Locations */}
<section className="bg-primary-soft py-10 sm:py-12 md:py-14">
  <div className="container-site mx-auto w-full px-4 sm:px-6">
    <h2 className="text-xl font-bold sm:text-2xl md:text-3xl">
      Home Healthcare Services in Different Cities
    </h2>

    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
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
        title="Need Help Choosing a Healthcare Service?"
        text="Tell us about the patient's needs, and our team can help you explore the available options."
      />
    </>
  );
}

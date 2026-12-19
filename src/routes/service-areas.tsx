import { createFileRoute, Link } from "@tanstack/react-router";
import { LOCATIONS } from "@/data/locations";
import {
  Breadcrumbs,
  pageMeta,
} from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/service-areas")({
  head: () =>
    pageMeta(
      "Home Healthcare Service Areas in Bihar | Life Save Home Care",
      "Explore locations where Life Save Home Care accepts enquiries for home healthcare and ambulance arrangements. Availability is confirmed individually.",
      "/service-areas"
    ),
  component: ServiceAreasPage,
});

function ServiceAreasPage() {
  return (
    <main>
      <section className="bg-primary-soft py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumbs
            items={[
              { label: "Service Areas" },
            ]}
          />

          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
              Our Service Locations
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
              Home Healthcare Services in Bihar
            </h1>

            <p className="mt-5 text-base leading-8 text-muted-foreground md:text-lg">
              Life Save Home Care accepts enquiries for home healthcare
              services and ambulance arrangements across selected
              locations in Bihar. Our team is based in Patna.
              Service availability is confirmed individually based
              on the patient's location and requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Explore Our Service Locations
              </h2>

              <p className="mt-3 text-muted-foreground">
                Select a city to learn more about home healthcare
                services and ambulance enquiry options.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {LOCATIONS.map((location) => (
                <Link
                  key={location.slug}
                  to="/home-healthcare/$city"
                  params={{ city: location.slug }}
                  className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-md"
                >
                  <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                    Home Healthcare in {location.city}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Explore home healthcare information and enquire about nursing,
                    patient care and ambulance arrangements involving {location.city}.
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Explore services
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

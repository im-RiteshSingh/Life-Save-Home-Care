import { createFileRoute } from "@tanstack/react-router";
import { byCategory } from "@/data/services";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { ServiceCard } from "@/components/site/ServiceCard";
import { CtaBand } from "@/components/site/Cta";

export const Route = createFileRoute("/services")({
  head: () => pageMeta(
    "All Home Healthcare & Ambulance Services in Patna | Life Save",
    "Browse every Life Save Home Care service in Patna: ICU at home, nursing, doctor visits, elderly care, physiotherapy, specialized care and ambulance.",
    "/services",
  ),
  component: ServicesPage,
});

const groups = [
  { id: "home", title: "Home Healthcare Services" },
  { id: "specialized", title: "Specialized Care at Home" },
  { id: "ambulance", title: "Ambulance & Patient Transport" },
] as const;

function ServicesPage() {
  return (
    <>
      <PageHeader crumb="Services" title="Our Services in Patna" intro="Find the right care for your family. Every service is arranged after understanding the patient's needs and the treating doctor's advice." />
      {groups.map((g, i) => (
        <section key={g.id} className={i % 2 ? "bg-secondary/60 py-14" : "py-14"}>
          <div className="container-site">
            <h2 className="text-2xl font-bold md:text-3xl">{g.title}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {byCategory(g.id).map((s) => <ServiceCard key={s.slug} s={s} />)}
            </div>
          </div>
        </section>
      ))}
      <CtaBand title="Not sure which service you need?" text="Tell us about the patient and we will help you choose." />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { byCategory } from "@/data/services";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { ServiceCard } from "@/components/site/ServiceCard";
import { CtaBand } from "@/components/site/Cta";
import specializedCareBackground from "@/assets/specialized-care-background.jpg";
export const Route = createFileRoute("/specialized-care")({
  head: () => pageMeta(
    "Specialized Care at Home in Patna | Life Save Home Care",
    "Explore tracheostomy, wound dressing, tube feeding, catheter care, vaccination, bedridden, post-operative, cancer, paralysis and dementia care at home in Patna.",
    "/specialized-care",
  ),
  component: SpecializedCare,
});

function SpecializedCare() {
  return (
    <>
      <PageHeader
  crumb="Specialized Care"
  title="Specialized Care at Home in Patna"
  intro="Care for specific patient needs, following the treating doctor's advice. Contact our team to discuss the care plan and confirm arrangements."
  backgroundImage={specializedCareBackground}
/>
      <section className="py-14">
        <div className="container-site grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {byCategory("specialized").map((s) => <ServiceCard key={s.slug} s={s} showImage />)}
        </div>
      </section>
      <CtaBand title="Discuss your care requirement" text="Share the treating doctor's advice so our team can help coordinate suitable support." />
    </>
  );
}
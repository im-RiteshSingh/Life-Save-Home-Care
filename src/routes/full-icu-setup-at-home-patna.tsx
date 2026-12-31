
import { createFileRoute } from "@tanstack/react-router";
import { IcuTypePage } from "@/components/site/IcuTypePage";
import { pageMeta } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/full-icu-setup-at-home-patna")({
  head: () =>
    pageMeta(
      "Full ICU Setup at Home in Patna | Life Save Home Care",
      "Explore full home ICU equipment arrangements, including ventilator support, subject to clinical assessment and availability in Patna.",
      "/full-icu-setup-at-home-patna",
      "article"
    ),
  component: () => <IcuTypePage type="full" />,
});


import { createFileRoute } from "@tanstack/react-router";
import { IcuTypePage } from "@/components/site/IcuTypePage";
import { pageMeta } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/general-icu-setup-at-home-patna")({
  head: () =>
    pageMeta(
      "General ICU Setup at Home in Patna | Life Save Home Care",
      "Enquire about general ICU equipment, patient monitoring and nursing arrangements at home in Patna.",
      "/general-icu-setup-at-home-patna",
      "article"
    ),
  component: () => <IcuTypePage type="general" />,
});

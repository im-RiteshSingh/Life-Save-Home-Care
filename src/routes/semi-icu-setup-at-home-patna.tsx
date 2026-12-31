
import { createFileRoute } from "@tanstack/react-router";
import { IcuTypePage } from "@/components/site/IcuTypePage";
import { pageMeta } from "@/components/site/Breadcrumbs";

export const Route = createFileRoute("/semi-icu-setup-at-home-patna")({
  head: () =>
    pageMeta(
      "Semi ICU Setup at Home in Patna | Life Save Home Care",
      "Enquire about semi ICU equipment and nursing arrangements at home in Patna. Patient assessment and availability confirmation required.",
      "/semi-icu-setup-at-home-patna",
      "article"
    ),
  component: () => <IcuTypePage type="semi" />,
});

import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/foley-catheterization-at-home")({
  head: () => serviceHead("foley-catheterization-at-home"),
  component: () => <ServicePage slug="foley-catheterization-at-home" />,
});

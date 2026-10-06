import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/icu-setup-critical-care-at-home")({
  head: () => serviceHead("icu-setup-critical-care-at-home"),
  component: () => <ServicePage slug="icu-setup-critical-care-at-home" />,
});

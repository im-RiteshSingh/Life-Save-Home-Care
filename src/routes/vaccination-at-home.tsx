import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/vaccination-at-home")({
  head: () => serviceHead("vaccination-at-home"),
  component: () => <ServicePage slug="vaccination-at-home" />,
});

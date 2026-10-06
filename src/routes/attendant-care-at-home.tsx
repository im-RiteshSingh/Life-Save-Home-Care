import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/attendant-care-at-home")({
  head: () => serviceHead("attendant-care-at-home"),
  component: () => <ServicePage slug="attendant-care-at-home" />,
});

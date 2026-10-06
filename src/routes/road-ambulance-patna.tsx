import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/road-ambulance-patna")({
  head: () => serviceHead("road-ambulance-patna"),
  component: () => <ServicePage slug="road-ambulance-patna" />,
});

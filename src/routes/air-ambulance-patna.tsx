import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/air-ambulance-patna")({
  head: () => serviceHead("air-ambulance-patna"),
  component: () => <ServicePage slug="air-ambulance-patna" />,
});
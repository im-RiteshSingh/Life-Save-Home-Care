import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/air-ambulance")({
  head: () => serviceHead("air-ambulance"),
  component: () => <ServicePage slug="air-ambulance" />,
});

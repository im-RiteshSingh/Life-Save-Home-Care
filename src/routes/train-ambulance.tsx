import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/train-ambulance")({
  head: () => serviceHead("train-ambulance"),
  component: () => <ServicePage slug="train-ambulance" />,
});

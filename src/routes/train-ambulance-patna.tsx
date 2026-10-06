import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/train-ambulance-patna")({
  head: () => serviceHead("train-ambulance-patna"),
  component: () => <ServicePage slug="train-ambulance-patna" />,
});
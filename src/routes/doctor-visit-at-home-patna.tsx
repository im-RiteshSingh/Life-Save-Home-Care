import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/doctor-visit-at-home-patna")({
  head: () => serviceHead("doctor-visit-at-home-patna"),
  component: () => <ServicePage slug="doctor-visit-at-home-patna" />,
});

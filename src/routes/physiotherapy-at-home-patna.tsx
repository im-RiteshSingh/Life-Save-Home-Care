import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/physiotherapy-at-home-patna")({
  head: () => serviceHead("physiotherapy-at-home-patna"),
  component: () => <ServicePage slug="physiotherapy-at-home-patna" />,
});

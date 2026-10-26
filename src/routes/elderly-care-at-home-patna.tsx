
import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/elderly-care-at-home-patna")({
  head: () => serviceHead("elderly-care-at-home-patna"),
  component: () => (
    <ServicePage slug="elderly-care-at-home-patna" />
  ),
});

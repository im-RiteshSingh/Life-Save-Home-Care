import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/tracheostomy-care-at-home")({
  head: () => serviceHead("tracheostomy-care-at-home"),
  component: () => <ServicePage slug="tracheostomy-care-at-home" />,
});

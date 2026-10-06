import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/bedridden-care-at-home")({
  head: () => serviceHead("bedridden-care-at-home"),
  component: () => <ServicePage slug="bedridden-care-at-home" />,
});

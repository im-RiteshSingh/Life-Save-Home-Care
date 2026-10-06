import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/cancer-care-at-home")({
  head: () => serviceHead("cancer-care-at-home"),
  component: () => <ServicePage slug="cancer-care-at-home" />,
});

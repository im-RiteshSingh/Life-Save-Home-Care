import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/paralysis-care-at-home")({
  head: () => serviceHead("paralysis-care-at-home"),
  component: () => <ServicePage slug="paralysis-care-at-home" />,
});

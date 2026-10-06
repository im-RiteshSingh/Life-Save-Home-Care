import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/patient-care-at-home")({
  head: () => serviceHead("patient-care-at-home"),
  component: () => <ServicePage slug="patient-care-at-home" />,
});

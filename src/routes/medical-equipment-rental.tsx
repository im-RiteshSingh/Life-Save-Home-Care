import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/medical-equipment-rental")({
  head: () => serviceHead("medical-equipment-rental"),
  component: () => <ServicePage slug="medical-equipment-rental" />,
});

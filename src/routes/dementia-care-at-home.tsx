import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/dementia-care-at-home")({
  head: () => serviceHead("dementia-care-at-home"),
  component: () => <ServicePage slug="dementia-care-at-home" />,
});

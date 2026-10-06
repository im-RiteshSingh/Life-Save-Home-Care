import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/wound-dressing-at-home")({
  head: () => serviceHead("wound-dressing-at-home"),
  component: () => <ServicePage slug="wound-dressing-at-home" />,
});

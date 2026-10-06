import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/ryles-tube-feeding-at-home")({
  head: () => serviceHead("ryles-tube-feeding-at-home"),
  component: () => <ServicePage slug="ryles-tube-feeding-at-home" />,
});

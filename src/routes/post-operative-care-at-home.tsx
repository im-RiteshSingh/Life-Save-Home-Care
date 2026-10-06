import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/post-operative-care-at-home")({
  head: () => serviceHead("post-operative-care-at-home"),
  component: () => <ServicePage slug="post-operative-care-at-home" />,
});

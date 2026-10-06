import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/post-hospitalization-care")({
  head: () => serviceHead("post-hospitalization-care"),
  component: () => <ServicePage slug="post-hospitalization-care" />,
});

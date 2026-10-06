import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/blood-test-at-home-patna")({
  head: () => serviceHead("blood-test-at-home-patna"),
  component: () => <ServicePage slug="blood-test-at-home-patna" />,
});

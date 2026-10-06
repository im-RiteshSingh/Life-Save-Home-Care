import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/site/ServicePage";

export const Route = createFileRoute("/home-nursing-care-patna")({
  head: () => serviceHead("home-nursing-care-patna"),
  component: () => <ServicePage slug="home-nursing-care-patna" />,
});

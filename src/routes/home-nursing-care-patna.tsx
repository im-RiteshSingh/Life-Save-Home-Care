import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/home-nursing-care-patna")({
  beforeLoad: () => {
    throw redirect({ to: "/nursing-care-at-home-patna", statusCode: 301 });
  },
});

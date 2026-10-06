import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { BookingForm } from "@/components/site/BookingForm";

export const Route = createFileRoute("/book")({
  validateSearch: z.object({ service: z.string().optional() }),
  head: () => pageMeta("Book a Home Healthcare Service in Patna | Life Save", "Request home nursing, ICU setup, doctor visit, physiotherapy or an ambulance in Patna. Quick booking form with WhatsApp and call options.", "/book"),
  component: Book,
});

function Book() {
  const { service } = Route.useSearch();
  return (
    <>
      <PageHeader crumb="Book a Service" title="Book a Service" intro="Share a few basic details. Our team will contact you to understand the requirement and confirm availability." />
      <section className="py-12">
        <div className="container-site max-w-3xl"><BookingForm defaultService={service ?? ""} /></div>
      </section>
    </>
  );
}

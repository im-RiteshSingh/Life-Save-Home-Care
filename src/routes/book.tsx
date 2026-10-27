import bookBanner from "@/assets/book-service-banner.jpg";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader } from "@/components/site/SimplePage";
import { BookingForm } from "@/components/site/BookingForm";

export const Route = createFileRoute("/book")({
  validateSearch: z.object({ service: z.string().optional() }),
   head: () => pageMeta("Book Home Care or Ambulance in Patna | Life Save", "Request ICU setup, nursing, doctor consultation, physiotherapy, blood tests at home or road, train and air ambulance services in Patna.", "/book"),
  component: Book,
});

function Book() {
  const { service } = Route.useSearch();
  return (
    <>
      <PageHeader crumb="Book a Service" title="Book a Service" intro="Share a few basic details. Our team will contact you to understand the requirement and confirm availability." backgroundImage={bookBanner} className="book-page-header" />
      <section className="py-12">
        <div className="container-site max-w-3xl"><BookingForm defaultService={service ?? ""} /></div>
      </section>
    </>
  );
}

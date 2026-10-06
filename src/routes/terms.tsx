import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/terms")({
  head: () => pageMeta("Terms & Conditions | Life Save Home Care", "Terms for using the Life Save Home Care website and requesting home healthcare or ambulance services in Patna.", "/terms"),
  component: () => (
    <>
      <PageHeader crumb="Terms & Conditions" title="Terms & Conditions" />
      <Prose>
        <p>By using this website you agree to these terms.</p>
        <h2>Service requests</h2>
        <p>Submitting a request does not confirm a booking. Services are confirmed after our team speaks with you and are subject to availability, patient assessment and the treating doctor's guidance.</p>
        <h2>Charges</h2>
        <p>Charges are shared before a service begins and depend on the requirement. Medicines and consumables may be charged separately.</p>
        <h2>Information on this website</h2>
        <p>Content on this website is general information and is not medical advice.</p>
        <h2>Business details</h2>
        <p>{SITE.name}, {SITE.addressLine1}, Patna-{SITE.postalCode}. GSTIN: {SITE.gstin}.</p>
      </Prose>
    </>
  ),
});

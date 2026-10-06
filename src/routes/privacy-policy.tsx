import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageMeta("Privacy Policy | Life Save Home Care", "How Life Save Home Care collects, uses and protects the information you share when requesting care.", "/privacy-policy"),
  component: () => (
    <>
      <PageHeader crumb="Privacy Policy" title="Privacy Policy" />
      <Prose>
        <p>This policy explains how {SITE.name} handles information you share with us through this website, phone or WhatsApp.</p>
        <h2>What we collect</h2>
        <ul><li>Contact details: name, mobile number and optional email.</li><li>Basic patient details you choose to share: name, age, brief condition and address.</li><li>For ambulance requests: pickup, destination and hospital names.</li></ul>
        <h2>How we use it</h2>
        <p>Only to respond to your request, arrange care or transport, and follow up about the service. We do not sell your information.</p>
        <h2>How the booking form works</h2>
        <p>The booking form does not store your details on this website. It prepares a WhatsApp message which you send to us; WhatsApp's own privacy terms apply to that message.</p>
        <h2>Sensitive information</h2>
        <p>Please share only what is needed to arrange care. Detailed medical records can be discussed directly with our team.</p>
        <h2>Contact</h2>
        <p>For privacy questions, email {SITE.email} or call {SITE.phoneDisplay}.</p>
      </Prose>
    </>
  ),
});

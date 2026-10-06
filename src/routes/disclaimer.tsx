import { createFileRoute } from "@tanstack/react-router";
import { DISCLAIMER } from "@/lib/site";
import { pageMeta } from "@/components/site/Breadcrumbs";
import { PageHeader, Prose } from "@/components/site/SimplePage";

export const Route = createFileRoute("/disclaimer")({
  head: () => pageMeta("Medical Disclaimer | Life Save Home Care", "Important information about the scope of home healthcare and ambulance support provided by Life Save Home Care.", "/disclaimer"),
  component: () => (
    <>
      <PageHeader crumb="Disclaimer" title="Medical Disclaimer" />
      <Prose>
        <p>{DISCLAIMER}</p>
        <p>Home healthcare does not replace emergency hospital care. If someone has chest pain, breathing difficulty, signs of stroke, severe bleeding or loses consciousness, take them to the nearest hospital or call 112 immediately.</p>
        <p>Information on this website is general and should not be used to diagnose or treat any condition. Always follow the advice of the treating doctor.</p>
      </Prose>
    </>
  ),
});

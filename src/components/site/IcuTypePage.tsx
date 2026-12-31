
import { Check, ShieldAlert } from "lucide-react";
import { BookButton, CallButton, WhatsAppButton } from "./Cta";

type IcuType = "semi" | "full" | "general";

const icuContent = {
  semi: {
    title: "Semi ICU Setup at Home in Patna",
    description:
      "Semi ICU equipment and nursing arrangements at home, planned according to the patient's condition and treating doctor's recommendations.",
    intro:
      "Semi ICU arrangements may be considered for patients who require additional monitoring and respiratory support. The treating doctor should determine whether this level of home care is appropriate.",
    equipment: [
      "Patient bed and air bed",
      "Cardiac monitor",
      "BiPAP or CPAP machine",
      "Oxygen cylinders",
      "Infusion machines",
      "Suction machine",
      "Manual BP machine and glucometer",
      "Pulse oximeter and nebulizer",
      "Wheelchair",
      "Emergency kit, Ambu bag and laryngoscope",
      "Bain circuit",
      "Nursing and GDA support",
    ],
  },
  full: {
    title: "Full ICU Setup at Home in Patna",
    description:
      "Full home ICU equipment arrangements, including advanced monitoring and ventilator support, subject to clinical assessment and availability.",
    intro:
      "Full ICU arrangements may be considered for selected patients requiring advanced monitoring or respiratory support. A clinical assessment and suitable staffing arrangements are essential before planning home care.",
    equipment: [
      "Patient bed and air bed",
      "Cardiac monitor",
      "ICU ventilator",
      "Oxygen cylinders",
      "Infusion machines",
      "Suction machine",
      "Manual BP machine and glucometer",
      "Pulse oximeter and nebulizer",
      "Emergency kit",
      "Ambu bag and laryngoscope",
      "Bain circuit",
      "Emergency medicines as prescribed and appropriately arranged",
      "Nursing support, subject to assessment and availability",
    ],
  },
  general: {
    title: "General ICU Setup at Home in Patna",
    description:
      "General home ICU equipment and bedside-care arrangements based on prescribed patient monitoring and nursing requirements.",
    intro:
      "General ICU arrangements are planned around the patient's prescribed monitoring, bedside equipment and nursing requirements. The treating doctor should confirm the appropriate equipment and level of care.",
    equipment: [
      "Patient bed and air bed",
      "Cardiac monitor",
      "Oxygen cylinder",
      "Suction machine",
      "Manual BP machine and glucometer",
      "Pulse oximeter and nebulizer",
      "Wheelchair",
      "Emergency kit",
      "Ambu bag and laryngoscope",
      "Bain circuit",
      "Nursing and GDA support",
      "Physiotherapy visit, when recommended and available",
    ],
  },
};

export function IcuTypePage({ type }: { type: IcuType }) {
  const content = icuContent[type];

  const message = `Hello, I would like to enquire about ${content.title}. Please guide me regarding patient assessment and availability.`;

  return (
    <>
      <section className="border-b bg-card">
        <div className="container-site px-4 py-12 sm:px-6 md:py-16">
          <p className="text-sm font-semibold text-primary">
            <a href="/services">Services</a>
            {" / "}
            <a href="/icu-setup-critical-care-at-home">ICU Setup at Home</a>
          </p>

          <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-tight md:text-5xl">
            {content.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground">
            {content.intro}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <BookButton
              service="icu-setup-critical-care-at-home"
              label="Enquire About ICU Setup"
            />
            <CallButton />
            <WhatsAppButton message={message} />
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-site px-4 sm:px-6">
          <h2 className="text-2xl font-bold md:text-3xl">
            Equipment and Support
          </h2>

          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
            The following equipment and support items may be considered
            according to the patient's requirements. Actual arrangements
            must be confirmed after assessment.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {content.equipment.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border bg-card p-4"
              >
                <Check
                  className="mt-0.5 size-5 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary/60 py-14">
        <div className="container-site px-4 sm:px-6">
          <h2 className="text-2xl font-bold">
            Patient Assessment and Care Planning
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
            Before arranging equipment or healthcare support, the
            patient's condition, doctor's instructions, home environment,
            monitoring needs and staffing requirements should be reviewed.
            Equipment and service availability will be confirmed
            individually.
          </p>

          <div className="mt-6 rounded-xl border border-emergency/20 bg-emergency/5 p-5">
            <h3 className="flex items-center gap-2 font-bold">
              <ShieldAlert className="size-5 text-emergency" />
              Important Medical Information
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The treating doctor must determine the appropriate level
              of care, equipment and staffing. Home ICU arrangements
              are not suitable for every critically ill patient and
              are not equivalent to a hospital ICU or emergency
              department. Do not delay emergency hospital care when
              urgently required.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="container-site px-4 sm:px-6">
          <h2 className="text-2xl font-bold">
            Enquire About {content.title}
          </h2>
          <p className="mt-3 text-muted-foreground">
            Contact Life Save Home Care Private Limited in Patna to
            discuss patient requirements and equipment availability.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <BookButton
              service="icu-setup-critical-care-at-home"
              label="Book an Enquiry"
            />
            <CallButton />
            <WhatsAppButton message={message} />
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            <a
              href="/icu-setup-critical-care-at-home"
              className="font-semibold text-primary hover:underline"
            >
              ← Back to ICU Setup at Home
            </a>
          </p>
        </div>
      </section>
    </>
  );
}

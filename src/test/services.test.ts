import { describe, expect, it } from "vitest";
import { services } from "@/data/services";

describe("Offered services", () => {
  it("offers exactly the six selected services in the requested order", () => {
    expect(services.map((service) => service.name)).toEqual([
      "ICU Setup at Home",
      "Nursing Care at Home",
      "Doctor Consultation at Home",
      "Physiotherapy at Home",
      "Blood Test at Home",
      "ALS Ambulance Service",
    ]);
  });

  it("keeps related service links within the offered services", () => {
    const slugs = services.map((service) => service.slug);
    for (const service of services) {
      for (const related of service.related) expect(slugs).toContain(related);
    }
  });
});
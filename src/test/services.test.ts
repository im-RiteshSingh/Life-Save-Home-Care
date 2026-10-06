import { describe, expect, it } from "vitest";
import { services } from "@/data/services";

describe("Offered services", () => {
  it("keeps the five home services and adds road, train and air ambulance in order", () => {
    expect(services.filter((service) => service.category !== "specialized").map((service) => service.name)).toEqual([
      "ICU Setup at Home",
      "Nursing Care at Home",
      "Doctor Consultation at Home",
      "Physiotherapy at Home",
      "Blood Test at Home",
      "Road Ambulance Service",
      "Train Ambulance Service",
      "Air Ambulance Service",
    ]);
  });

  it("retains the road ambulance URL and provides the requested rail and air options", () => {
    expect(services.filter((service) => service.category === "ambulance").map((service) => service.slug)).toEqual([
      "road-ambulance-patna", "train-ambulance-patna", "air-ambulance-patna",
    ]);
  });

  it("keeps related service links within the offered services", () => {
    const slugs = services.map((service) => service.slug);
    for (const service of services) {
      for (const related of service.related) expect(slugs).toContain(related);
    }
  });

  it("restores the ten previous specialization services with their original URLs", () => {
    expect(services.filter((service) => service.category === "specialized").map((service) => [service.slug, service.name])).toEqual([
      ["tracheostomy-care-at-home", "Tracheostomy Care at Home"],
      ["wound-dressing-at-home", "Wound Dressing at Home"],
      ["ryles-tube-feeding-at-home", "Ryles Tube Feeding at Home"],
      ["foley-catheterization-at-home", "Foley Catheterization at Home"],
      ["vaccination-at-home", "Vaccination at Home"],
      ["bedridden-care-at-home", "Bedridden Care at Home"],
      ["post-operative-care-at-home", "Post Operative Care at Home"],
      ["cancer-care-at-home", "Cancer Care at Home"],
      ["paralysis-care-at-home", "Paralysis Care at Home"],
      ["dementia-care-at-home", "Dementia Care at Home"],
    ]);
  });
});
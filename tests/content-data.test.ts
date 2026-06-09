import { describe, expect, it } from "vitest";
import { locations } from "../data/locations";
import { services } from "../data/services";
import { siteConfig } from "../data/site";

describe("FlowRight content model", () => {
  it("includes every required service category for the homepage and route set", () => {
    const slugs = services.map((service) => service.slug);

    expect(slugs).toEqual(
      expect.arrayContaining([
        "emergency-plumbing",
        "furnace-repair",
        "drain-cleaning",
        "water-heaters",
        "maintenance-plans",
        "water-damage-restoration",
        "commercial-services",
        "water-quality"
      ])
    );
  });

  it("includes the required launch locations", () => {
    const slugs = locations.map((location) => location.slug);

    expect(slugs).toEqual(expect.arrayContaining(["calgary", "airdrie", "okotoks", "cochrane"]));
  });

  it("keeps the fictional demo disclaimer available globally", () => {
    expect(siteConfig.demoDisclaimer).toContain("fictional demo company");
  });
});

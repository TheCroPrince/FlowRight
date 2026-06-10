import { describe, expect, it } from "vitest";
import { locationFaqs } from "../data/location-faqs";
import { locationReviews } from "../data/location-reviews";
import { locations } from "../data/locations";

describe("FlowRight per-location content", () => {
  const slugs = locations.map((location) => location.slug);

  it("provides reviews for every location", () => {
    for (const slug of slugs) {
      expect(locationReviews[slug], `reviews missing for ${slug}`).toBeDefined();
      expect(locationReviews[slug].length).toBeGreaterThanOrEqual(2);
    }
  });

  it("provides FAQs for every location", () => {
    for (const slug of slugs) {
      expect(locationFaqs[slug], `faqs missing for ${slug}`).toBeDefined();
      expect(locationFaqs[slug].length).toBeGreaterThanOrEqual(3);
    }
  });

  it("has no orphaned review or FAQ slugs", () => {
    const valid = new Set(slugs);
    for (const slug of Object.keys(locationReviews)) {
      expect(valid.has(slug), `orphan review slug ${slug}`).toBe(true);
    }
    for (const slug of Object.keys(locationFaqs)) {
      expect(valid.has(slug), `orphan faq slug ${slug}`).toBe(true);
    }
  });

  it("keeps review ratings in a plausible range", () => {
    for (const reviews of Object.values(locationReviews)) {
      for (const review of reviews) {
        expect(review.rating).toBeGreaterThanOrEqual(4);
        expect(review.rating).toBeLessThanOrEqual(5);
      }
    }
  });
});

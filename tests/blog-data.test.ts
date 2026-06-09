import { describe, expect, it } from "vitest";
import { blogPosts, getPostBySlug } from "../data/blog";
import { dispatchHub, locations } from "../data/locations";
import { services } from "../data/services";

describe("FlowRight blog content", () => {
  it("has unique slugs and substantial bodies", () => {
    const slugs = blogPosts.map((post) => post.slug);
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const post of blogPosts) {
      expect(post.title.length).toBeGreaterThan(0);
      expect(post.excerpt.length).toBeGreaterThan(0);
      expect(post.body.length).toBeGreaterThan(400);
    }
  });

  it("has no leftover draft artifacts or unnormalized brand name", () => {
    for (const post of blogPosts) {
      expect(post.body).not.toContain("END OF DOCUMENT");
      expect(post.body).not.toContain("BLOG SECTION");
      expect(post.body).not.toContain("Home »");
      expect(post.body).not.toMatch(/FlowRight's/);
    }
  });

  it("only links to real service slugs", () => {
    const serviceSlugs = new Set(services.map((service) => service.slug));
    for (const post of blogPosts) {
      for (const slug of post.relatedServices) {
        expect(serviceSlugs.has(slug)).toBe(true);
      }
    }
  });

  it("resolves posts by slug", () => {
    expect(getPostBySlug(blogPosts[0].slug)?.title).toBe(blogPosts[0].title);
    expect(getPostBySlug("does-not-exist")).toBeUndefined();
  });
});

describe("FlowRight map coordinates", () => {
  it("gives every location plausible Southern Alberta coordinates", () => {
    for (const location of [dispatchHub, ...locations]) {
      expect(location.lat).toBeGreaterThan(49);
      expect(location.lat).toBeLessThan(54);
      expect(location.lng).toBeGreaterThan(-116);
      expect(location.lng).toBeLessThan(-110);
    }
  });
});

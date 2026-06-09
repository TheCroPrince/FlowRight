import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import { BlogCard } from "@/components/blog/blog-card";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { breadcrumbJsonLd, serializeJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Resources & Blog",
  description:
    "Seasonal plumbing and HVAC tips for Calgary and Southern Alberta homeowners from fictional FlowRight — freeze protection, maintenance planning, and inspections."
};

export default function BlogIndexPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbJsonLd([
              { name: "Home", item: "/" },
              { name: "Blog", item: "/blog" }
            ])
          )
        }}
      />
      <PageHero
        eyebrow="Resources"
        title="Plumbing & HVAC tips for Southern Alberta"
        description="Practical, seasonal advice from the FlowRight team to help you protect your home, lower costs, and avoid emergencies."
      />
      <section className="bg-white py-16">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}

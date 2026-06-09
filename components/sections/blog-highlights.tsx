import { blogPosts } from "@/data/blog";
import { BlogCard } from "@/components/blog/blog-card";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

export function BlogHighlights() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="bg-flow-cloud py-20">
      <Container>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-black uppercase text-flow-blue">Resources</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight text-flow-navy sm:text-5xl">
              Seasonal tips from the FlowRight team
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              Practical plumbing and HVAC advice for Southern Alberta homes — from winter freeze protection to smarter maintenance planning.
            </p>
          </div>
          <Button href="/blog" variant="outline" className="shrink-0">
            View all articles
          </Button>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.05} className="h-full">
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

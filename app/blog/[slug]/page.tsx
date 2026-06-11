import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { blogPosts, formatPostDate, getPostBySlug } from "@/data/blog";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { ArticleBody } from "@/components/blog/markdown";
import { BlogCard } from "@/components/blog/blog-card";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { blogPostingJsonLd, breadcrumbJsonLd, serializeJsonLd } from "@/lib/schema";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedServices = services.filter((service) => post.relatedServices.includes(service.slug));
  const moreArticles = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([
            blogPostingJsonLd(post),
            breadcrumbJsonLd([
              { name: "Home", item: "/" },
              { name: "Blog", item: "/blog" },
              { name: post.title, item: `/blog/${post.slug}` }
            ])
          ])
        }}
      />

      <section className="bg-flow-cloud py-14">
        <Container className="max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-flow-blue hover:text-flow-navy">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              All articles
            </Link>
            <p className="rounded-full bg-flow-blue/10 px-3 py-1 text-xs font-black uppercase tracking-wide text-flow-blue">
              {post.category}
            </p>
          </div>
          <h1 className="mt-6 font-display text-4xl font-black leading-tight text-flow-navy sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-700">{post.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-bold text-slate-500">
            <span className="inline-flex items-center gap-2">
              <CalendarDays aria-hidden="true" className="h-4 w-4 text-flow-blue" />
              {formatPostDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock aria-hidden="true" className="h-4 w-4 text-flow-blue" />
              {post.readMinutes} min read
            </span>
          </div>
        </Container>
      </section>

      <article className="bg-white py-14">
        <Container className="max-w-3xl">
          <ArticleBody>{post.body}</ArticleBody>

          <div className="mt-14 rounded-xl bg-flow-navy p-8 text-white shadow-xl shadow-slate-950/20">
            <h2 className="font-display text-2xl font-black">Need a hand from a Calgary pro?</h2>
            <p className="mt-3 max-w-xl text-blue-100">
              FlowRight provides plumbing and HVAC support across Calgary and Southern Alberta. Book online in minutes or call our dispatch team.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/book" variant="danger">
                Schedule Online
              </Button>
              <Button href={siteConfig.phoneHref} variant="light">
                Call {siteConfig.phoneDisplay}
              </Button>
            </div>
          </div>

          {relatedServices.length > 0 ? (
            <div className="mt-14">
              <h2 className="font-display text-2xl font-black text-flow-navy">Related services</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {relatedServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-flow-cloud p-4 transition hover:border-flow-blue hover:bg-white"
                  >
                    <span>
                      <span className="block font-black text-flow-navy group-hover:text-flow-blue">{service.title}</span>
                      <span className="mt-1 block text-sm text-slate-600">{service.shortDescription}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-flow-blue transition group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </article>

      {moreArticles.length > 0 ? (
        <section className="bg-flow-cloud py-16">
          <Container>
            <h2 className="font-display text-3xl font-black text-flow-navy">More from the blog</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {moreArticles.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </main>
  );
}

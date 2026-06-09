import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatPostDate, type BlogPost } from "@/data/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm shadow-slate-950/5 transition duration-200 hover:-translate-y-1 hover:border-flow-blue hover:shadow-xl hover:shadow-slate-950/10"
    >
      <div className="flex items-center gap-3 text-xs font-black uppercase tracking-wide">
        <span className="rounded-full bg-flow-blue/10 px-3 py-1 text-flow-blue">{post.category}</span>
        <span className="text-slate-400">{post.readMinutes} min read</span>
      </div>
      <h3 className="mt-4 font-display text-2xl font-black leading-tight text-flow-navy transition group-hover:text-flow-blue">
        {post.title}
      </h3>
      <p className="mt-3 leading-7 text-slate-600">{post.excerpt}</p>
      <div className="mt-auto flex items-center justify-between pt-6">
        <span className="text-sm font-semibold text-slate-500">{formatPostDate(post.date)}</span>
        <span className="inline-flex items-center gap-1 text-sm font-bold text-flow-blue">
          Read article
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

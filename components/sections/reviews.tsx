import { Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type ReviewsProps = {
  title: string;
  ratingLabel: string;
  reviews: Testimonial[];
  tone?: "white" | "cloud";
};

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
      />
      <path
        fill="#FF3D00"
        d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0124 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 01-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
      />
    </svg>
  );
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5 text-flow-gold" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} aria-hidden="true" className={index < rating ? "h-4 w-4 fill-current" : "h-4 w-4 text-slate-300"} />
      ))}
    </div>
  );
}

export function Reviews({ ratingLabel, reviews, title, tone = "white" }: ReviewsProps) {
  return (
    <section className={cn("py-20", tone === "cloud" ? "bg-flow-cloud" : "bg-white")}>
      <Container>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-black uppercase text-flow-blue">{ratingLabel}</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight text-flow-navy sm:text-5xl">{title}</h2>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm shadow-slate-950/5">
            <GoogleMark className="h-7 w-7" />
            <div className="leading-tight">
              <div className="flex items-center gap-1">
                <span className="font-display text-xl font-black text-flow-navy">4.9</span>
                <StarRow rating={5} />
              </div>
              <p className="text-xs font-bold text-slate-500">Google Reviews</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review.name} delay={index * 0.05}>
              <article className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm shadow-slate-950/5">
                <div className="flex items-center justify-between">
                  <StarRow rating={review.rating} />
                  <GoogleMark className="h-5 w-5" />
                </div>
                <p className="mt-4 min-h-32 text-base leading-7 text-slate-700">&ldquo;{review.quote}&rdquo;</p>
                <div className="mt-auto flex items-center gap-3 border-t border-slate-100 pt-4">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-flow-cloud font-black text-flow-blue">
                    {review.name.charAt(0)}
                  </span>
                  <div className="leading-tight">
                    <p className="font-black text-flow-navy">{review.name}</p>
                    <p className="text-sm font-semibold text-slate-500">
                      {review.location} &middot; {review.service}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

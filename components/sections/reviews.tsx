import { Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

type ReviewsProps = {
  title: string;
  ratingLabel: string;
  reviews: Testimonial[];
};

export function Reviews({ ratingLabel, reviews, title }: ReviewsProps) {
  return (
    <section className="bg-white py-20">
      <Container>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-black uppercase text-flow-blue">{ratingLabel}</p>
            <h2 className="mt-3 font-display text-4xl font-black leading-tight text-flow-navy sm:text-5xl">{title}</h2>
          </div>
          <div className="flex items-center gap-1 text-flow-gold">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} aria-hidden="true" className="h-5 w-5 fill-current" />
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review.name} delay={index * 0.05}>
              <article className="h-full rounded-lg border border-slate-200 bg-white p-6 shadow-sm shadow-slate-950/5">
                <p className="text-xs font-black uppercase text-flow-blue">{review.service}</p>
                <p className="mt-4 min-h-32 text-base leading-7 text-slate-700">"{review.quote}"</p>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-black text-flow-navy">{review.name}</p>
                  <p className="text-sm font-semibold text-slate-500">{review.location}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { ServiceIcon } from "@/components/icons/service-icons";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type ServiceGridProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  services: Service[];
  variant?: "compact" | "cards" | "featured";
};

export function ServiceGrid({ eyebrow, title, description, services, variant = "cards" }: ServiceGridProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className={cn("py-20", variant === "featured" ? "bg-flow-cloud" : "bg-white")} id="services">
      <Container>
        <div className="max-w-3xl">
          {eyebrow ? <p className="font-black uppercase text-flow-blue">{eyebrow}</p> : null}
          <h2 className="mt-3 font-display text-4xl font-black leading-tight text-flow-navy sm:text-5xl">{title}</h2>
          {description ? <p className="mt-4 text-lg leading-8 text-slate-700">{description}</p> : null}
        </div>

        <div className={cn("mt-10 grid gap-5", variant === "compact" ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3")}>
          {services.map((service, index) => (
            <motion.article
              key={service.slug}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: reduceMotion ? 0 : index * 0.04, duration: reduceMotion ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className="group rounded-lg border border-slate-200 bg-white p-6 shadow-sm shadow-slate-950/5"
            >
              <div className="flex items-start justify-between gap-5">
                <div className="grid h-12 w-12 place-items-center rounded-md bg-cyan-50 text-flow-blue">
                  <ServiceIcon className="h-6 w-6" name={service.icon} />
                </div>
                {service.urgency ? (
                  <span className="rounded-full bg-flow-cloud px-3 py-1 text-[11px] font-black uppercase text-flow-navy">
                    {service.urgency}
                  </span>
                ) : null}
              </div>
              <p className="mt-5 text-xs font-black uppercase text-flow-blue">{service.categoryLabel}</p>
              <h3 className="mt-2 text-2xl font-black text-flow-navy">{service.title}</h3>
              <p className="mt-3 min-h-20 text-sm leading-6 text-slate-600">{service.shortDescription}</p>
              <Link
                className="mt-6 inline-flex items-center gap-2 text-sm font-black text-flow-blue transition group-hover:gap-3"
                href={`/services/${service.slug}`}
              >
                {service.ctaLabel}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

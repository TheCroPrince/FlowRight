"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, Phone, Star } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 };

  return (
    <section className="overflow-hidden bg-flow-cloud">
      <Container className="grid items-center gap-8 py-8 lg:min-h-[720px] lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:py-16">
        <motion.div
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1"
        >
          <div className="relative overflow-hidden rounded-lg border border-white bg-white shadow-2xl shadow-slate-950/15">
            <Image
              priority
              alt="Original FlowRight service van and technician outside a Southern Alberta home"
              className="aspect-[16/11] h-full w-full object-cover"
              height={1024}
              src={siteConfig.heroImage}
              width={1536}
            />
          </div>
          <div className="absolute -bottom-5 left-5 max-w-xs rounded-lg bg-white p-4 shadow-xl shadow-slate-950/15">
            <p className="text-xs font-extrabold uppercase text-flow-blue">Response-ready crews</p>
            <p className="mt-1 text-sm font-semibold text-slate-600">Plumbing, heating, drains, and cleanup coordinated from one service desk.</p>
          </div>
        </motion.div>

        <motion.div
          initial={initial}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 0.1, duration: reduceMotion ? 0.01 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="order-2"
        >
          <p className="font-black uppercase text-flow-blue">Experts in Plumbing, HVAC, Drains & Water Cleanup</p>
          <h1 className="mt-4 font-display text-5xl font-black leading-[0.95] tracking-normal text-flow-navy sm:text-6xl lg:text-7xl">
            Service that keeps your home running right.
          </h1>
          <p className="mt-6 max-w-xl text-lg font-semibold leading-8 text-slate-700">
            Premium plumbing and HVAC support for Calgary and Southern Alberta homes, properties, and small businesses.
          </p>

          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-extrabold uppercase text-flow-red">Demo service line:</p>
            <a className="mt-1 block font-display text-4xl font-black text-flow-navy sm:text-5xl" href={siteConfig.phoneHref}>
              {siteConfig.phoneDisplay}
            </a>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/book" size="lg" variant="danger">
              <CalendarCheck aria-hidden="true" className="h-5 w-5" />
              Schedule Online
            </Button>
            <Button href={siteConfig.phoneHref} size="lg" variant="light">
              <Phone aria-hidden="true" className="h-5 w-5" />
              Call Demo Line
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-bold text-flow-navy">
            <span className="flex items-center gap-1 text-flow-gold">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} aria-hidden="true" className="h-4 w-4 fill-current" />
              ))}
            </span>
            <span>Rated 4.9 by Southern Alberta homeowners</span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type FaqItem = { question: string; answer: string };

export function FaqAccordion({
  eyebrow = "FAQ",
  title,
  items,
  className
}: {
  eyebrow?: string;
  title: string;
  items: readonly FaqItem[];
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className={cn("bg-flow-cloud py-20", className)}>
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-black uppercase text-flow-blue">{eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl font-black leading-tight text-flow-navy sm:text-5xl">{title}</h2>
        </div>
        <div className="grid gap-3">
          {items.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question} className="rounded-lg border border-slate-200 bg-white shadow-sm">
                <button
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-black text-flow-navy"
                  type="button"
                  onClick={() => setOpenIndex(open ? -1 : index)}
                >
                  {item.question}
                  <ChevronDown
                    aria-hidden="true"
                    className={cn("h-5 w-5 shrink-0 transition", open ? "rotate-180 text-flow-blue" : "text-slate-400")}
                  />
                </button>
                <div className={cn("grid transition-all duration-200", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 leading-7 text-slate-700">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

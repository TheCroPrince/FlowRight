"use client";

import Link from "next/link";
import { Menu, Phone, Search, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

function BrandMark() {
  return (
    <span className="flex items-center gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-md bg-flow-navy text-white shadow-lg shadow-slate-950/15">
        <span className="h-5 w-5 rounded-full border-4 border-flow-cyan border-t-white" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-2xl font-black uppercase tracking-normal text-flow-navy">
          FlowRight
        </span>
        <span className="block text-[11px] font-extrabold uppercase text-slate-500">Plumbing & HVAC</span>
      </span>
    </span>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container className="relative flex min-h-20 items-center justify-between gap-5 py-3">
        <Link href="/" aria-label="FlowRight home">
          <BrandMark />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              className="text-sm font-extrabold text-flow-navy transition hover:text-flow-blue"
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            aria-expanded={searchOpen}
            aria-label="Open search"
            className="grid h-11 w-11 place-items-center rounded-md border border-slate-200 text-flow-navy transition hover:border-flow-blue hover:text-flow-blue"
            type="button"
            onClick={() => setSearchOpen((value) => !value)}
          >
            <Search aria-hidden="true" className="h-5 w-5" />
          </button>
          <Button href="/book" variant="danger">
            Schedule
          </Button>
          <Button href={siteConfig.phoneHref} variant="secondary">
            <Phone aria-hidden="true" className="h-4 w-4" />
            {siteConfig.phoneDisplay}
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            aria-label={`Call ${siteConfig.phoneDisplay}`}
            className="grid h-11 w-11 place-items-center rounded-md bg-flow-navy text-white"
            href={siteConfig.phoneHref}
          >
            <Phone aria-hidden="true" className="h-5 w-5" />
          </a>
          <button
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="grid h-11 w-11 place-items-center rounded-md border border-slate-200 text-flow-navy"
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>

        {searchOpen ? (
          <div className="absolute right-6 top-full hidden w-[420px] rounded-lg border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-950/15 lg:block">
            <label className="text-xs font-extrabold uppercase text-slate-500" htmlFor="site-search">
              Search FlowRight
            </label>
            <div className="mt-2 flex items-center gap-2 rounded-md border border-slate-200 px-3">
              <Search aria-hidden="true" className="h-4 w-4 text-flow-blue" />
              <input
                id="site-search"
                className="min-h-11 flex-1 border-0 bg-transparent text-sm font-semibold outline-none"
                placeholder="Drain cleaning, furnace repair, coupons"
                type="search"
              />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-bold text-flow-navy">
              <Link className="rounded-md bg-flow-cloud px-3 py-2 hover:text-flow-blue" href="/services/drain-cleaning">
                Drain cleaning
              </Link>
              <Link className="rounded-md bg-flow-cloud px-3 py-2 hover:text-flow-blue" href="/services/furnace-repair">
                Furnace repair
              </Link>
            </div>
          </div>
        ) : null}
      </Container>

      <div
        className={cn(
          "grid border-t border-slate-200 bg-white transition-all duration-200 lg:hidden",
          menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <Container className="grid gap-2 py-4">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                className="rounded-md px-3 py-3 text-sm font-extrabold text-flow-navy hover:bg-flow-cloud"
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button className="mt-2 w-full" href="/book" variant="danger">
              Schedule Online
            </Button>
          </Container>
        </div>
      </div>
    </header>
  );
}

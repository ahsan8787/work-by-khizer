"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import TechPill from "@/components/TechPill";
import { itServices, techStack } from "@/lib/data";

const PAGE_SIZE = 6;

export default function ItServices() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(itServices.length / PAGE_SIZE);
  const items = itServices.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  const goTo = (next: number) => {
    setPage(Math.max(0, Math.min(totalPages - 1, next)));
  };

  return (
    <section id="services" className="px-4 py-14 sm:px-5 md:px-6 md:py-24">
      <Reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-16">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold text-primary sm:mb-6 sm:text-sm">
          <span className="material-symbols-outlined text-base">developer_mode</span>
          Build + Market
        </div>
        <h2 className="font-display mb-4 text-3xl font-bold tracking-tight sm:mb-6 sm:text-4xl md:text-5xl">
          IT & Digital <span className="text-primary">Capabilities</span>
        </h2>
        <p className="text-[15px] text-muted sm:text-lg">
          We don&apos;t only run growth systems. We also design, build, and ship the websites, apps, and marketing stack that those systems run on.
        </p>
      </Reveal>

      <div
        key={page}
        className="mx-auto grid max-w-[1280px] scroll-mt-28 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((service, i) => (
          <Reveal key={service.title} delay={i * 50}>
            <article className="glass-card hover-lift flex h-full flex-col rounded-xl p-5 sm:p-7">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="material-symbols-outlined">{service.icon}</span>
              </span>
              <h3 className="font-display mb-3 text-xl font-semibold">{service.title}</h3>
              <p className="mb-6 text-sm leading-relaxed text-muted">{service.body}</p>
              <div className="mt-auto flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-semibold text-[#475569]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {totalPages > 1 ? (
        <div className="mt-8 flex items-center justify-center gap-2 sm:mt-10 sm:gap-3">
          <button
            type="button"
            onClick={() => goTo(page - 1)}
            disabled={page === 0}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-outline bg-white text-primary shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous page"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              className={`flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold ${
                page === i
                  ? "bg-primary text-white shadow-sm"
                  : "border border-outline bg-white text-muted hover:text-primary"
              }`}
              aria-current={page === i ? "page" : undefined}
              aria-label={`Page ${i + 1}`}
            >
              {i + 1}
            </button>
          ))}
          <button
            type="button"
            onClick={() => goTo(page + 1)}
            disabled={page === totalPages - 1}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next page"
          >
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      ) : null}

      <Reveal className="mx-auto mt-14 max-w-[1280px]">
        <p className="mb-5 text-center text-sm font-semibold uppercase tracking-wider text-muted">
          Stack we build with
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {techStack.map((item) => (
            <TechPill key={item} name={item} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            View all services
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

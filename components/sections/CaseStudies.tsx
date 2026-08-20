"use client";

import { useRef } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { caseStudies } from "@/lib/data";

export default function CaseStudies() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("article");
    const gap = 24;
    const width = card instanceof HTMLElement ? card.offsetWidth + gap : el.clientWidth * 0.85;
    el.scrollBy({ left: dir * width, behavior: "smooth" });
  };

  return (
    <section id="case-studies" className="py-14 md:py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-4 pb-8 sm:px-5 md:flex-row md:items-end md:px-6 md:pb-12">
        <Reveal className="max-w-2xl">
          <h2 className="font-display mb-4 text-3xl font-bold sm:text-4xl md:text-5xl">
            Driving tangible growth through strategic precision.
          </h2>
          <p className="max-w-xl text-[15px] text-muted sm:text-lg">
            Infrastructure that generates revenue. Click any client to see the full case study.
          </p>
        </Reveal>
        <div className="flex gap-4">
          <button
            onClick={() => scrollByCard(-1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-outline bg-white text-primary shadow-sm hover:-translate-y-0.5"
            aria-label="Previous"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <button
            onClick={() => scrollByCard(1)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-sm hover:-translate-y-0.5"
            aria-label="Next"
          >
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-8 sm:gap-6 sm:px-5 md:px-6"
      >
        {caseStudies.map((study) => (
          <article
            key={study.title}
            className="group relative flex w-[min(85vw,340px)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-outline/30 bg-white md:w-[600px]"
          >
            <div className="relative h-48 overflow-hidden sm:h-64">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${study.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold tracking-wider text-primary uppercase backdrop-blur-sm">
                  {study.tag}
                </span>
              </div>
            </div>
            <div className="flex flex-grow flex-col justify-between p-5 sm:p-8">
              <div>
                <h3 className="font-display mb-3 text-xl font-semibold sm:text-2xl">{study.title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted">{study.body}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-outline/20 pt-6">
                {study.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-display text-2xl font-semibold text-primary">{metric.value}</p>
                    <p className="text-sm font-semibold text-muted">{metric.label}</p>
                  </div>
                ))}
              </div>
              <Link href={study.href} className="mt-6 inline-flex items-center text-sm font-semibold text-primary">
                Read more
                <span className="material-symbols-outlined ml-1 text-base">arrow_forward</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

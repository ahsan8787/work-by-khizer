"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { caseStudies } from "@/lib/data";

export default function CaseStudies() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const pageRef = useRef(0);
  const pagesRef = useRef(1);
  const pausedRef = useRef(false);

  useEffect(() => {
    pageRef.current = page;
  }, [page]);

  useEffect(() => {
    pagesRef.current = pages;
  }, [pages]);

  const metrics = useCallback(() => {
    const el = trackRef.current;
    const card = el?.querySelector("article");
    if (!el || !(card instanceof HTMLElement)) {
      return { step: 0, visible: 1, pageCount: 1 };
    }
    const styles = getComputedStyle(el);
    const gap = Number.parseFloat(styles.columnGap || styles.gap) || 24;
    const step = card.offsetWidth + gap;
    const visible = Math.max(1, Math.round(el.clientWidth / step));
    const pageCount = Math.max(1, Math.ceil(caseStudies.length / visible));
    return { step, visible, pageCount };
  }, []);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { step, visible, pageCount } = metrics();
    setPages(pageCount);
    if (!step) return;
    const next = Math.round(el.scrollLeft / (step * visible));
    setPage(Math.min(pageCount - 1, Math.max(0, next)));
  }, [metrics]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const animRef = useRef<number | null>(null);

  const animateTo = useCallback((left: number) => {
    const el = trackRef.current;
    if (!el) return;
    if (animRef.current) cancelAnimationFrame(animRef.current);

    const start = el.scrollLeft;
    const dist = left - start;
    if (Math.abs(dist) < 2) return;

    el.style.scrollSnapType = "none";
    const duration = 1400;
    const t0 = performance.now();
    const ease = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      el.scrollLeft = start + dist * ease(p);
      if (p < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        animRef.current = null;
        el.style.scrollSnapType = "";
      }
    };
    animRef.current = requestAnimationFrame(tick);
  }, []);

  const scrollByCard = (dir: -1 | 1) => {
    const { step, visible, pageCount } = metrics();
    const next = Math.min(pageCount - 1, Math.max(0, pageRef.current + dir));
    animateTo(next * step * visible);
  };

  const goToPage = useCallback(
    (index: number) => {
      const { step, visible } = metrics();
      animateTo(index * step * visible);
    },
    [animateTo, metrics],
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      const count = pagesRef.current;
      if (count <= 1) return;
      goToPage((pageRef.current + 1) % count);
    }, 6000);

    return () => window.clearInterval(id);
  }, [goToPage]);

  return (
    <section id="case-studies" className="px-4 py-14 sm:px-6 md:px-8 md:py-24">
      <div
        className="mx-auto max-w-[1520px]"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        onTouchStart={() => {
          pausedRef.current = true;
        }}
        onTouchEnd={() => {
          window.setTimeout(() => {
            pausedRef.current = false;
          }, 4000);
        }}
      >
        <div className="mb-8 flex flex-col items-center text-center md:mb-12">
        <Reveal className="max-w-3xl">
          <h2 className="font-display mb-4 text-3xl font-bold sm:text-4xl md:text-5xl">
            Driving tangible growth through strategic precision.
          </h2>
          <p className="mx-auto max-w-xl text-[15px] text-muted sm:text-lg">
            Infrastructure that generates revenue. Click any client to see the full case study.
          </p>
        </Reveal>
        <div className="mt-6 flex gap-4">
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
        className="hide-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain pb-2"
      >
        {caseStudies.map((study) => (
          <article
            key={study.title}
            className="group relative flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-outline/30 bg-white md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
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
                <p className="mb-6 text-sm leading-relaxed break-words text-muted">{study.body}</p>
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

        {pages > 1 ? (
          <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Case studies pages">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goToPage(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  page === i ? "w-8 bg-primary" : "w-2.5 bg-primary/25 hover:bg-primary/45"
                }`}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={page === i ? "true" : undefined}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

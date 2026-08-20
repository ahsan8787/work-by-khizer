"use client";

import { useEffect, useRef, useState } from "react";
import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import { brandRows, chartBars } from "@/lib/data";

export default function LiveResults() {
  const chartRef = useRef<HTMLDivElement>(null);
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGrown(false);
          requestAnimationFrame(() => {
            requestAnimationFrame(() => setGrown(true));
          });
        } else {
          setGrown(false);
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-5 md:px-6 md:py-24">
      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="flex flex-col gap-6 lg:sticky lg:top-32 lg:col-span-5 lg:gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary sm:text-sm">
              <span className="material-symbols-outlined text-sm">insights</span>
              REAL-TIME ANALYTICS
            </div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl md:text-5xl">
              Campaign <br />
              <span className="text-primary">Intelligence</span>
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-muted sm:text-lg">
              We don&apos;t run campaigns and hope for the best. Every engagement comes
              with a live performance dashboard so you see ROAS, CPL, and pipeline
              impact in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-xl border border-outline/30 bg-white p-5 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                <span className="material-symbols-outlined">bolt</span>
              </div>
              <div>
                <p className="text-sm font-medium text-muted">Conversion Velocity</p>
                <p className="mt-1 text-2xl font-bold">+142%</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-xl border border-outline/30 bg-white p-5 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <div>
                <p className="text-sm font-medium text-muted">Quality Score</p>
                <p className="mt-1 text-2xl font-bold">9.8/10</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <div className="hover-lift relative min-w-0 overflow-hidden rounded-[1.25rem] bg-white/80 p-4 shadow-[0_20px_40px_rgba(0,104,95,0.08)] backdrop-blur-md sm:rounded-[1.5rem] sm:p-8">
            <div className="mb-6 flex flex-col items-start gap-3 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-lg font-bold sm:text-xl">Campaign Performance</h3>
                <p className="mt-1 text-sm text-muted">
                  Aggregated tracking across all digital touchpoints
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-3 py-1.5 text-xs font-bold tracking-widest text-green-700">
                <div className="pulse-dot h-2 w-2 rounded-full bg-green-500" />
                LIVE
              </div>
            </div>

            <div className="mb-8 grid grid-cols-1 gap-3 sm:mb-10 sm:grid-cols-3 sm:gap-4">
              <Kpi label="TikTok Reach" value={600} suffix="K+" change="+540%" />
              <Kpi label="Followers" value={370} suffix="K+" change="+7,300%" />
              <Kpi label="Hires Placed" value={100} suffix="+" change="5K inq" />
            </div>

            <div>
              <div className="mb-4 flex flex-col gap-1 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted sm:text-sm">
                  6-Month Trajectory
                </h4>
                <span className="text-xs font-medium text-primary">TikTok Follower Growth</span>
              </div>
              <div ref={chartRef} className="relative pt-6 sm:pt-7">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[140px] sm:h-[180px]">
                  <div className="absolute inset-0 border-t border-outline/15" />
                  <div className="absolute top-1/4 right-0 left-0 border-t border-outline/15" />
                  <div className="absolute top-2/4 right-0 left-0 border-t border-outline/15" />
                  <div className="absolute top-3/4 right-0 left-0 border-t border-outline/15" />
                </div>
                <div className="relative flex h-[140px] items-end justify-between gap-1.5 sm:h-[180px] sm:gap-4">
                  {chartBars.map((bar, i) => {
                    const last = i === chartBars.length - 1;
                    return (
                      <div key={bar.month} className="group flex h-full w-full items-end justify-center">
                        <div
                          className={`relative w-full max-w-12 rounded-t-md ${
                            last
                              ? "bg-primary shadow-[0_0_15px_rgba(0,104,95,0.4)]"
                              : "bg-primary/45 hover:bg-primary/65"
                          }`}
                          style={{
                            height: grown ? `${Math.max(10, bar.height)}%` : "8px",
                            transition: `height 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) ${i * 120}ms`,
                          }}
                        >
                          <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold whitespace-nowrap text-primary sm:-top-6 sm:text-xs">
                            {bar.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-3 flex justify-between border-t border-outline/30 pt-3">
                  {chartBars.map((bar, i) => (
                    <span
                      key={bar.month}
                      className={`w-full text-center text-[10px] font-medium sm:text-xs ${
                        i === chartBars.length - 1 ? "font-bold text-primary" : "text-muted"
                      }`}
                    >
                      {bar.month}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-3 border-t border-outline/20 pt-6">
              {brandRows.map((row) => (
                <div
                  key={row.name}
                  className="flex flex-col gap-1 text-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-semibold">{row.name}</p>
                    <p className="text-muted">{row.category}</p>
                  </div>
                  <p className="font-semibold text-primary">{row.result}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Kpi({
  label,
  value,
  suffix,
  change,
}: {
  label: string;
  value: number;
  suffix: string;
  change: string;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-outline/20 bg-background/50 p-4 sm:p-5">
      <span className="text-sm font-medium text-muted">{label}</span>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <span className="text-2xl font-bold sm:text-3xl">
          <CountUp value={value} suffix={suffix} />
        </span>
        <span className="rounded bg-green-50 px-1.5 py-0.5 text-xs font-bold text-green-600">
          {change}
        </span>
      </div>
    </div>
  );
}

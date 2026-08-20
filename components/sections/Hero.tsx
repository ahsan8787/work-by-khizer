"use client";

import Image from "next/image";
import Link from "next/link";
import CountUp from "@/components/CountUp";
import { heroStats } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative mx-auto flex max-w-[1280px] flex-col justify-center px-4 pb-16 pt-[calc(6rem+env(safe-area-inset-top))] sm:px-5 sm:pt-[140px] sm:pb-24 md:px-6">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative z-10 flex flex-col gap-5 sm:gap-6">
          <div
            className="hero-in inline-flex items-center gap-2 self-start rounded-full bg-[#F1F5F9] px-3 py-1.5 text-xs font-semibold tracking-wide text-[#475569] sm:px-4 sm:py-2 sm:text-sm"
            style={{ animationDelay: "80ms" }}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            Growth Infrastructure
          </div>

          <h1
            className="hero-in font-display text-[clamp(1.375rem,6.2vw,3.5rem)] font-bold leading-[1.18] tracking-tight break-words"
            style={{ animationDelay: "180ms" }}
          >
            We Build Inbound Acquisition
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            Systems That Scale Revenue.
          </h1>

          <p
            className="hero-in max-w-lg text-[15px] leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: "300ms" }}
          >
            We design and ship websites, web apps, and digital platforms in Next.js,
            React, and WordPress — then connect them to SEO, automation, and
            performance marketing so your IT stack actually drives revenue.
          </p>

          <div
            className="hero-in flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:pt-4"
            style={{ animationDelay: "420ms" }}
          >
            <Link
              href="/book"
              className="hover-lift inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 py-3 text-center text-sm font-semibold text-white hover:bg-primary-container sm:px-8"
            >
              Book Strategy Call
            </Link>
            <Link
              href="/portfolio"
              className="hover-lift inline-flex min-h-12 items-center justify-center rounded-lg border border-outline bg-white/60 px-6 py-3 text-center text-sm font-semibold text-foreground backdrop-blur-sm hover:bg-white sm:px-8"
            >
              See the Work
            </Link>
          </div>

          <div
            className="hero-in flex items-center gap-3 pt-4 sm:pt-8"
            style={{ animationDelay: "540ms" }}
          >
            <div className="flex -space-x-2">
              {["A", "B", "C"].map((letter) => (
                <div
                  key={letter}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-primary text-xs font-bold text-white"
                >
                  {letter}
                </div>
              ))}
            </div>
            <span className="text-xs text-muted sm:text-sm">Trusted by 50+ enterprise teams</span>
          </div>
        </div>

        <div
          className="hero-in relative mx-auto flex h-[280px] w-full max-w-md items-center justify-center overflow-hidden sm:h-[400px] sm:max-w-none md:h-[560px] lg:overflow-visible"
          style={{ animationDelay: "260ms" }}
        >
          <div className="mascot-glow absolute h-48 w-48 rounded-full bg-primary/25 blur-3xl sm:h-64 sm:w-64 md:h-80 md:w-80" />
          <div className="float-soft relative z-10 flex w-full max-w-[520px] items-center justify-center md:max-w-[750px]">
            <Image
              src="/brand/penguin.png"
              alt="TECHALA mascot"
              width={900}
              height={900}
              className="h-auto w-[130%] max-w-none mix-blend-screen drop-shadow-[0_20px_50px_rgba(0,104,95,0.25)] sm:w-[155%] md:w-[175%]"
              priority
            />
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 md:mt-20 md:grid-cols-4">
        {heroStats.map((stat, i) => (
          <div
            key={stat.label}
            className="hero-in hover-lift rounded-2xl border border-outline/30 bg-white/90 p-4 shadow-sm sm:p-6"
            style={{ animationDelay: `${640 + i * 90}ms` }}
          >
            <div className="mb-1 font-display text-2xl font-bold text-primary sm:mb-2 sm:text-3xl md:text-4xl">
              <CountUp
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                decimals={stat.decimals}
              />
            </div>
            <div className="text-[11px] font-semibold tracking-wide text-muted sm:text-sm">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

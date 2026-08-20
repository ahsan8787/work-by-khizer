import Image from "next/image";
import Link from "next/link";
import { creativesRow1, creativesRow2 } from "@/lib/data";
import Reveal from "@/components/Reveal";

type Creative = {
  src: string;
  brand: string;
  line: string;
  cta: string;
};

function MarqueeRow({
  items,
  direction,
  size,
}: {
  items: Creative[];
  direction: "left" | "right";
  size: "lg" | "sm";
}) {
  const looped = [...items, ...items, ...items, ...items];
  const box =
    size === "lg"
      ? "h-[220px] w-[176px] sm:h-[280px] sm:w-[224px] md:h-[320px] md:w-[256px]"
      : "h-[200px] w-[160px] sm:h-[256px] sm:w-[204px] md:h-[292px] md:w-[234px]";

  return (
    <div className={`flex w-max gap-3 sm:gap-5 ${direction === "left" ? "creative-marquee-left" : "creative-marquee-right"}`}>
      {looped.map((item, i) => (
        <article
          key={`${item.brand}-${i}`}
          className={`${box} hover-lift group relative shrink-0 overflow-hidden rounded-2xl border border-outline/20 bg-white shadow-sm`}
        >
          <Image
            src={item.src}
            alt={`${item.brand} campaign creative`}
            fill
            sizes="(max-width: 640px) 176px, (max-width: 768px) 224px, 256px"
            quality={90}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
            <p className="text-[10px] font-semibold tracking-[0.18em] text-white/80 uppercase sm:text-xs">
              {item.brand}
            </p>
            <p className="font-display mt-0.5 text-sm font-semibold text-white sm:text-base">{item.line}</p>
            <span className="mt-2 inline-flex rounded-md bg-primary px-2.5 py-1 text-[10px] font-semibold text-white sm:text-xs">
              {item.cta}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function CreativesMarquee() {
  return (
    <section className="relative overflow-hidden py-14 md:py-24">
      <Reveal className="mx-auto mb-10 max-w-3xl px-4 text-center sm:px-5 md:mb-16 md:px-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-outline/30 bg-white/50 px-4 py-2 backdrop-blur-md sm:mb-6">
          <span className="material-symbols-outlined text-sm text-primary">campaign</span>
          <span className="text-xs font-semibold uppercase tracking-wider text-muted sm:text-sm">
            Proven Creatives
          </span>
        </div>
        <h2 className="font-display mb-4 text-3xl font-bold sm:mb-6 sm:text-4xl md:text-5xl">Performance Meets Precision</h2>
        <p className="mx-auto max-w-2xl text-[15px] text-muted sm:text-lg">
          Explore a gallery of data-driven ad creatives engineered for maximum conversion.
        </p>
      </Reveal>

      <div className="relative flex flex-col gap-4 overflow-hidden py-4 sm:gap-5 sm:py-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-background to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-background to-transparent md:w-32" />
        <MarqueeRow items={creativesRow1} direction="left" size="lg" />
        <MarqueeRow items={creativesRow2} direction="right" size="sm" />
      </div>

      <div className="mt-10 px-4 text-center sm:mt-16">
        <Link
          href="/book"
          className="hover-lift inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-sm font-semibold text-white sm:w-auto"
        >
          Start Your Campaign
          <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </Link>
      </div>
    </section>
  );
}

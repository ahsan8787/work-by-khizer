import Link from "next/link";
import Reveal from "@/components/Reveal";
import { portfolio } from "@/lib/data";

export default function Portfolio() {
  const featured = portfolio[0];
  const rest = portfolio.slice(1);

  return (
    <section id="portfolio" className="mx-auto max-w-[1280px] space-y-10 px-4 py-14 sm:px-5 md:space-y-16 md:px-6 md:py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
          OUR IMPACT
        </span>
        <h2 className="font-display mb-4 text-3xl font-bold sm:text-4xl md:text-5xl">Products &amp; Brands We&apos;ve Built</h2>
        <p className="text-[15px] text-muted sm:text-lg">
          Custom software — POS, ERP, marketplaces, AI tools — plus the growth systems that scale them.
        </p>
      </Reveal>

      <Reveal>
        <Link href={featured.href} className="block">
          <article className="hover-lift group relative overflow-hidden rounded-xl border border-outline/30 bg-white">
            <div className="relative h-64 sm:h-96">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${featured.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white sm:p-8">
                <div className="mb-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs backdrop-blur-sm sm:text-sm">{featured.tag}</span>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs backdrop-blur-sm sm:text-sm">{featured.result}</span>
                </div>
                <h3 className="font-display mb-2 text-2xl font-semibold sm:text-3xl">{featured.title}</h3>
                <p className="max-w-md text-sm text-white/90 sm:text-base">{featured.body}</p>
              </div>
            </div>
          </article>
        </Link>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((item, i) => (
          <Reveal key={item.title} delay={i * 50}>
            <article className="hover-lift group flex h-full flex-col overflow-hidden rounded-xl border border-outline/30 bg-white">
              <div className="h-44 overflow-hidden">
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${item.image}')` }}
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">{item.tag}</p>
                <h3 className="font-display mb-2 text-xl font-bold sm:text-2xl">{item.title}</h3>
                <p className="mb-4 flex-1 text-sm text-muted">{item.body}</p>
                <Link href={item.href} className="inline-flex items-center text-sm font-semibold text-primary">
                  View details
                  <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <Link href="/book" className="group relative block h-[280px] overflow-hidden rounded-xl border border-outline/20 sm:h-[420px] md:h-[500px]">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBp1tifUQnFVi716rcc7-PcDiMTLSw_k0Fdl2H5vPPuauYFMRGEjO-Ds0RKPeYnXkyL41a85Yry5XjCcgeeQnWdFpeCQQaAatHtNif2E6J_9cj_lEDAE7O-vGrr1vLz2ukXDHsUY4MonOSJ9RbAxBoyMWieC-grKXakuitydzfnEE5JpqMxj1peOC8OtEgV18mnuRl3zbt_gh0EALfjD30O023n6xV7g0-lh-XUDeGJ9gF5e-7uGCrQ')",
            }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 p-6 text-center transition-colors group-hover:bg-black/30">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/20 backdrop-blur-md transition-transform group-hover:scale-110">
              <span className="material-symbols-outlined text-4xl text-white">play_arrow</span>
            </div>
            <h3 className="font-display mb-3 text-2xl text-white sm:mb-4 sm:text-4xl md:text-5xl">Agency Showreel 2025</h3>
            <p className="max-w-xl text-sm text-white/90 sm:text-lg">
              A glimpse into our process, our people, and the digital excellence we deliver.
            </p>
          </div>
        </Link>
      </Reveal>
    </section>
  );
}

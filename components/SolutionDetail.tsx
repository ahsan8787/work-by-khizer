import Link from "next/link";
import Reveal from "@/components/Reveal";
import FinalCTA from "@/components/sections/FinalCTA";
import { solutionDetails } from "@/lib/solutions";

export default function SolutionDetail({ slug }: { slug: string }) {
  const page = solutionDetails.find((item) => item.slug === slug);
  if (!page) return null;

  return (
    <>
      <section className="mx-auto max-w-[1280px] px-4 pt-[calc(6rem+env(safe-area-inset-top))] pb-10 sm:px-5 sm:pt-32 md:px-6 md:pt-36 md:pb-12">
        <Link href="/solutions" className="text-sm font-semibold text-primary">
          ← All Solutions
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary sm:mt-8">{page.badge}</p>
        <p className="mt-3 text-sm font-semibold text-muted">{page.audience}</p>
        <h1 className="font-display mt-4 max-w-4xl text-[clamp(1.5rem,7vw,3.75rem)] font-bold tracking-tight break-words sm:text-4xl md:text-6xl">{page.title}</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted sm:mt-6 sm:text-lg">{page.text}</p>
        <Link
          href="/book"
          className="hover-lift mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-white sm:mt-8 sm:w-auto"
        >
          {page.cta}
        </Link>
      </section>

      <section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-4 px-4 pb-12 sm:grid-cols-3 sm:px-5 md:px-6 md:pb-16">
        {page.stats.map((stat) => (
          <div key={stat.label} className="glass-card rounded-2xl p-6 text-center sm:p-8">
            <p className="font-display text-3xl font-bold text-primary sm:text-4xl">{stat.value}</p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-muted">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-12 sm:px-5 md:px-6 md:pb-16">
        <Reveal>
          <h2 className="font-display mb-4 text-2xl font-bold sm:text-3xl">Problems We Solve</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {page.problems.map((item, i) => (
            <Reveal key={item} delay={i * 50}>
              <div className="flex items-start gap-3 rounded-xl border border-outline/30 bg-white p-5">
                <span className="material-symbols-outlined text-error">close</span>
                <p className="text-sm leading-relaxed">{item}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-12 sm:px-5 md:px-6 md:pb-16">
        <Reveal>
          <h2 className="font-display mb-6 text-2xl font-bold sm:mb-8 sm:text-3xl">{page.layersTitle}</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {page.layers.map((layer, i) => (
            <Reveal key={layer.n} delay={i * 60}>
              <article className="glass-card relative h-full overflow-hidden rounded-xl p-7">
                <span className="font-display absolute top-4 right-5 text-5xl font-bold text-primary/10">{layer.n}</span>
                <p className="mb-3 text-xs font-bold tracking-widest text-primary">{layer.n}</p>
                <h3 className="font-display mb-3 text-xl font-semibold">{layer.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{layer.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-12 sm:px-5 md:px-6 md:pb-16">
        <Reveal>
          <h2 className="font-display mb-6 text-2xl font-bold sm:mb-8 sm:text-3xl">Before vs. After System Build</h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {page.comparisons.map((item) => (
            <div key={item.label} className="glass-card rounded-xl p-7">
              <p className="text-sm font-semibold text-muted">{item.label}</p>
              <p className="font-display mt-2 text-3xl font-bold text-primary">{item.change}</p>
              <div className="mt-5 flex flex-col gap-1 text-sm sm:flex-row sm:justify-between">
                <span className="text-muted">Before {item.before}</span>
                <span className="font-semibold">After {item.after}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-8 sm:px-5 md:px-6">
        <Reveal>
          <h2 className="font-display mb-6 text-2xl font-bold sm:text-3xl">Built for Specific Models</h2>
        </Reveal>
        <div className="flex flex-wrap gap-3">
          {page.audienceList.map((item) => (
            <span key={item} className="rounded-full border border-outline/40 bg-white px-5 py-2 text-sm font-semibold">
              {item}
            </span>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

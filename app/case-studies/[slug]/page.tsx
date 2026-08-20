import { notFound } from "next/navigation";
import Link from "next/link";
import { caseStudies } from "@/lib/data";
import FinalCTA from "@/components/sections/FinalCTA";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  return (
    <>
      <article className="mx-auto max-w-3xl px-4 pt-[calc(6rem+env(safe-area-inset-top))] pb-12 sm:px-5 sm:pt-32 md:px-6 md:pt-36 md:pb-16">
        <Link href="/case-studies" className="text-sm font-semibold text-primary">
          ← All Case Studies
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-primary">{study.tag}</p>
        <h1 className="font-display mt-3 text-[clamp(1.5rem,7vw,3rem)] font-bold break-words sm:text-4xl md:text-5xl">{study.title}</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted sm:mt-6 sm:text-lg">{study.body}</p>

        <div
          className="mt-8 h-48 rounded-2xl bg-cover bg-center sm:h-72"
          style={{ backgroundImage: `url('${study.image}')` }}
        />

        <div className="mt-10 grid grid-cols-2 gap-6">
          {study.metrics.map((metric) => (
            <div key={metric.label} className="glass-card min-w-0 rounded-xl p-4 sm:p-6">
              <p className="font-display text-xl font-bold break-words text-primary sm:text-3xl">{metric.value}</p>
              <p className="mt-1 text-xs font-semibold text-muted sm:text-sm">{metric.label}</p>
            </div>
          ))}
        </div>

        {study.context && (
          <Reveal className="mt-14">
            <h2 className="font-display mb-3 text-2xl font-semibold">01 — Business Context</h2>
            <p className="leading-relaxed text-muted">{study.context}</p>
          </Reveal>
        )}

        {study.challenge && (
          <Reveal className="mt-10">
            <h2 className="font-display mb-3 text-2xl font-semibold">
              02 — {study.challengeTitle ?? "Growth Challenge"}
            </h2>
            <p className="leading-relaxed text-muted">{study.challenge}</p>
          </Reveal>
        )}

        {study.built && (
          <Reveal className="mt-10">
            <h2 className="font-display mb-4 text-2xl font-semibold">03 — What We Built</h2>
            <ul className="space-y-3">
              {study.built.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {study.channels && (
          <Reveal className="mt-10">
            <h2 className="font-display mb-4 text-2xl font-semibold">
              04 — {study.channelsTitle ?? "Acquisition Channels"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {study.channels.map((channel) => (
                <span key={channel} className="rounded-full bg-[#F1F5F9] px-4 py-2 text-sm font-semibold text-[#475569]">
                  {channel}
                </span>
              ))}
            </div>
          </Reveal>
        )}
      </article>
      <FinalCTA />
    </>
  );
}

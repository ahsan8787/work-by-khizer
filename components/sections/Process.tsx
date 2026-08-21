import Reveal from "@/components/Reveal";
import { processSteps } from "@/lib/data";

export default function Process() {
  const firstFive = processSteps.slice(0, 5);
  const last = processSteps[5];

  return (
    <section className="px-4 py-14 sm:px-5 md:px-6 md:py-24">
      <Reveal className="mx-auto mb-10 max-w-4xl text-center md:mb-16">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary sm:mb-8 sm:text-sm">
          <span className="material-symbols-outlined text-base">autorenew</span>
          End-to-End System
        </div>
        <h2 className="font-display mb-4 text-3xl font-bold sm:mb-6 sm:text-4xl md:text-5xl">
          The Six-Layer <span className="text-primary">Revenue Engine</span>
        </h2>
        <p className="mx-auto max-w-2xl text-[15px] text-muted sm:text-lg">
          Every engagement activates all six infrastructure layers simultaneously — strategy, build, creative, acquisition, CRM, and optimisation working as one compound system.
        </p>
      </Reveal>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {firstFive.map((step, i) => (
          <Reveal
            key={step.n}
            delay={i * 80}
            className={step.n === "04" ? "lg:col-span-2" : ""}
          >
            <article className="glass-card hover-lift group relative h-full overflow-hidden rounded-xl p-5 sm:p-8">
              <div className="absolute top-0 right-0 p-4 opacity-5 transition-opacity group-hover:opacity-10 sm:p-6">
                <span className="font-display text-[80px] leading-none font-bold text-primary sm:text-[120px]">
                  {step.n}
                </span>
              </div>
              <div className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined">{step.icon}</span>
              </div>
              <h3 className="font-display relative z-10 mb-4 text-xl font-semibold">{step.title}</h3>
              <p className="relative z-10 text-sm leading-relaxed text-muted">{step.body}</p>
            </article>
          </Reveal>
        ))}

        <Reveal delay={400} className="lg:col-span-3">
          <article className="glass-card hover-lift group relative overflow-hidden rounded-xl border-primary/20 p-5 sm:p-8">
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center sm:right-8">
              <span className="font-display block text-[4.5rem] leading-none font-bold text-primary/15 sm:text-[6.25rem]">
                {last.n}
              </span>
            </div>
            <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/20 sm:h-16 sm:w-16">
                <span className="material-symbols-outlined text-3xl">{last.icon}</span>
              </div>
              <div>
                <h3 className="font-display mb-3 text-2xl font-semibold sm:text-3xl">{last.title}</h3>
                <p className="max-w-2xl text-[15px] text-muted sm:text-lg">{last.body}</p>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

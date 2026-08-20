import Reveal from "@/components/Reveal";

const problems = [
  { title: "Siloed Campaigns", body: "Isolated efforts that fail to compound over time." },
  { title: "Reactive Tactics", body: "Chasing algorithm changes instead of building foundations." },
  { title: "Opaque Analytics", body: "Vanity metrics obscuring true acquisition cost and ROI." },
  { title: "Unpredictable Growth", body: "Revenue swings driven by platform volatility." },
];

const solutions = [
  { title: "Integrated Ecosystem", body: "Channels designed to cross-pollinate and amplify yield." },
  { title: "Proactive Engineering", body: "Building owned assets that insulate against platform risk." },
  { title: "Unified Intelligence", body: "Clear, attributed data tracking the entire user lifecycle." },
  { title: "Scalable Predictability", body: "Systematic frameworks that turn capital into reliable growth." },
];

export default function ProblemSolution() {
  return (
    <section className="px-4 py-14 sm:px-5 md:px-6 md:py-24">
      <Reveal className="mx-auto mb-10 max-w-4xl text-center md:mb-24">
        <div className="mb-4 inline-flex items-center rounded-full bg-[#F1F5F9] px-4 py-1.5 text-xs font-semibold text-[#475569] sm:mb-6 sm:text-sm">
          <span className="mr-2 h-2 w-2 rounded-full bg-primary" />
          The Paradigm Shift
        </div>
        <h2 className="font-display text-3xl font-bold sm:text-4xl md:text-5xl">The Shift to Structural Growth</h2>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] text-muted sm:mt-6 sm:text-lg">
          Most businesses don&apos;t have a marketing problem. They have an infrastructure problem.
          Move away from disjointed tactics. Build an engineered ecosystem designed for scalable, predictable acquisition.
        </p>
      </Reveal>

      <div className="mx-auto grid max-w-5xl grid-cols-1 items-stretch gap-6 md:grid-cols-2">
        <Reveal className="h-full">
          <div className="glass-card hover-lift relative flex h-full flex-col overflow-hidden rounded-xl p-5 sm:p-8 md:p-12">
            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-error/40 to-error/10" />
            <div className="mb-8 flex min-h-12 items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-50 text-error">
                <span className="material-symbols-outlined">warning</span>
              </div>
              <h3 className="font-display text-xl font-semibold sm:text-2xl">Fragmented Marketing</h3>
            </div>
            <ul className="flex flex-1 flex-col justify-between gap-6">
              {problems.map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <div className="mt-1 flex shrink-0 rounded-full bg-error/10 p-1 text-error">
                    <span className="material-symbols-outlined text-base">close</span>
                  </div>
                  <div>
                    <h4 className="mb-1 text-sm font-bold">{item.title}</h4>
                    <p className="text-sm leading-relaxed text-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="h-full" delay={160}>
          <div className="glass-card hover-lift relative flex h-full flex-col overflow-hidden rounded-xl border-primary/20 p-5 sm:p-8 md:p-12">
            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-primary to-teal-200" />
            <div className="mb-8 flex min-h-12 items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <h3 className="font-display text-xl font-semibold sm:text-2xl">Acquisition Infrastructure</h3>
            </div>
            <ul className="flex flex-1 flex-col justify-between gap-6">
              {solutions.map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <div className="mt-1 flex shrink-0 rounded-full bg-primary/10 p-1 text-primary">
                    <span className="material-symbols-outlined text-base">check</span>
                  </div>
                  <div>
                    <h4 className="mb-1 text-sm font-bold">{item.title}</h4>
                    <p className="text-sm leading-relaxed text-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

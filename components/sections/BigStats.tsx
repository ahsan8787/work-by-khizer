import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import { bigStats } from "@/lib/data";

export default function BigStats() {
  return (
    <section className="px-4 py-14 sm:px-5 md:px-6 md:py-24">
      <Reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-16">
        <h2 className="font-display mb-4 text-3xl font-bold sm:text-4xl md:text-5xl">Proven Global Impact</h2>
        <p className="text-[15px] text-muted sm:text-lg">
          Delivering measurable results through intelligent digital strategies and scalable technology solutions.
        </p>
      </Reveal>

      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-3 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
        {bigStats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 80}>
            <div className="glass-card hover-lift flex h-full flex-col items-center justify-center rounded-2xl p-4 text-center sm:p-8">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 sm:mb-6 sm:h-16 sm:w-16">
                <span className="material-symbols-outlined text-2xl text-primary sm:text-3xl">{stat.icon}</span>
              </div>
              <div className="font-display mb-2 text-2xl font-bold text-primary sm:text-4xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted sm:text-sm">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

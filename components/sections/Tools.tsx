import Reveal from "@/components/Reveal";
import { tools } from "@/lib/data";

export default function Tools() {
  const loop = [...tools, ...tools];

  return (
    <section className="py-14 md:py-24">
      <Reveal className="mx-auto mb-8 max-w-3xl px-4 text-center sm:px-5 md:mb-12 md:px-6">
        <h2 className="font-display mb-4 text-3xl font-bold text-primary sm:text-4xl md:text-5xl">
          Integrated Growth Infrastructure
        </h2>
        <p className="text-[15px] text-muted sm:text-lg">
          Seamlessly connecting best-in-class platforms to architect your digital ecosystem.
        </p>
      </Reveal>

      <div className="relative overflow-hidden border-y border-outline/20 bg-white py-8">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-24" />
        <div className="marquee-left flex w-max gap-4 px-4">
          {loop.map((tool, i) => (
            <span
              key={`${tool}-${i}`}
              className="shrink-0 rounded-full border border-outline/40 bg-[#F1F5F9] px-6 py-3 text-sm font-semibold text-[#475569]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

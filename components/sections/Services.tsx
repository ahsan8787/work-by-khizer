import Link from "next/link";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="solutions" className="px-4 py-14 sm:px-5 md:px-6 md:py-24">
      <Reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-16">
        <h2 className="font-display mb-4 text-3xl font-bold tracking-tight sm:mb-6 sm:text-4xl md:text-5xl">
          Growth Service <span className="text-primary">Infrastructure</span>
        </h2>
        <p className="text-[15px] text-muted sm:text-lg">
          One company. Three infrastructure systems. We match your business model to the right acquisition architecture.
        </p>
      </Reveal>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 md:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 90}>
            <article
              className={`glass-card hover-lift group relative flex h-full flex-col overflow-hidden rounded-xl p-5 sm:p-8 ${
                service.featured ? "border-t-4 border-t-primary" : ""
              }`}
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 transition-opacity group-hover:opacity-20">
                <span className="material-symbols-outlined text-6xl text-primary">{service.bgIcon}</span>
              </div>
              <div className="z-10 mb-6">
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="material-symbols-outlined">{service.icon}</span>
                </span>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  {service.audience}
                </p>
                <h3 className="font-display mb-3 text-2xl font-semibold">{service.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{service.body}</p>
              </div>
              <div className="z-10 mt-auto mb-8 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-semibold text-[#475569]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href={service.href}
                className="z-10 inline-flex w-fit items-center text-sm font-semibold text-primary"
              >
                Explore Service
                <span className="material-symbols-outlined ml-1 text-base">arrow_forward</span>
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

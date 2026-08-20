import Link from "next/link";
import PageHero from "@/components/PageHero";
import FinalCTA from "@/components/sections/FinalCTA";
import { processSteps, services } from "@/lib/data";

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        badge="Growth Systems"
        title={
          <>
            Acquisition Infrastructure
            <br />
            For Every Model.
          </>
        }
        text="Pick the system that matches your business model. Every engagement activates all six infrastructure layers."
      />
      <section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-4 pb-12 sm:px-5 md:grid-cols-3 md:px-6 md:pb-16">
        {services.map((service) => (
          <article key={service.title} className="glass-card hover-lift flex flex-col rounded-xl p-5 sm:p-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {service.audience}
            </p>
            <h2 className="font-display mb-3 text-2xl font-semibold">{service.title}</h2>
            <p className="mb-6 text-sm leading-relaxed text-muted">{service.body}</p>
            <Link href={service.href} className="mt-auto text-sm font-semibold text-primary">
              Explore →
            </Link>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-8 sm:px-5 md:px-6">
        <h2 className="font-display mb-3 text-2xl font-bold sm:text-3xl">The Full Infrastructure Stack</h2>
        <p className="mb-8 max-w-2xl text-muted">
          We don&apos;t sell isolated tactics. Every engagement activates all six layers simultaneously.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {processSteps.map((step) => (
            <div key={step.n} className="glass-card min-w-0 rounded-xl p-3 sm:p-5">
              <p className="text-xs font-bold text-primary">{step.n}</p>
              <p className="mt-2 text-xs font-semibold leading-snug sm:text-sm">{step.title}</p>
            </div>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

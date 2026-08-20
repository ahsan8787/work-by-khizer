import Link from "next/link";
import PageHero from "@/components/PageHero";
import FinalCTA from "@/components/sections/FinalCTA";
import { itServices, techStack } from "@/lib/data";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="IT & Digital Services"
        title="Websites, Apps, SEO, and Marketing — Built as One System."
        text="We design and ship the product, then connect it to acquisition. Next.js, React, WordPress, apps, SEO, ads, and automation — under one team."
      />

      <section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-4 pb-12 sm:grid-cols-2 sm:px-5 md:px-6 md:pb-16 lg:grid-cols-3">
        {itServices.map((service) => (
          <article key={service.title} className="glass-card hover-lift flex h-full flex-col rounded-xl p-5 sm:p-8">
            <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined">{service.icon}</span>
            </span>
            <h2 className="font-display mb-3 text-2xl font-semibold">{service.title}</h2>
            <p className="mb-6 text-sm leading-relaxed text-muted">{service.body}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-semibold text-[#475569]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-8 sm:px-5 md:px-6">
        <div className="glass-card rounded-2xl p-5 text-center sm:p-8 md:p-12">
          <h2 className="font-display mb-4 text-2xl font-semibold sm:text-3xl">Technologies we work in</h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted">
            Modern web, CMS, ecommerce, and growth platforms — chosen for speed, SEO, and measurable revenue.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-outline/40 bg-white px-4 py-2 text-sm font-semibold text-[#475569]"
              >
                {item}
              </span>
            ))}
          </div>
          <Link
            href="/book"
            className="hover-lift mt-10 inline-flex rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-white"
          >
            Discuss a Build
          </Link>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

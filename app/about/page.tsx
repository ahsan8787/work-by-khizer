import PageHero from "@/components/PageHero";
import FinalCTA from "@/components/sections/FinalCTA";
import Reveal from "@/components/Reveal";
import { sitePhone, siteEmail } from "@/lib/data";

const notThis = ["A social media agency", "A creative studio", "A freelancer collective", "A local marketing company"];
const thisIs = [
  "A growth systems company",
  "A customer acquisition infrastructure partner",
  "A RevOps + performance marketing hybrid",
  "A build + market team — web, apps, SEO, ads",
];

const principles = [
  {
    n: "01",
    title: "Infrastructure Over Campaigns",
    body: "We build systems that generate predictable revenue — not one-off campaigns that stop working when you stop paying.",
  },
  {
    n: "02",
    title: "Data Over Opinions",
    body: "Every decision is backed by data. We measure what matters and cut what doesn't. No gut-feel strategy.",
  },
  {
    n: "03",
    title: "Systems Thinking",
    body: "We see the whole acquisition engine — strategy, infrastructure, creative, product, and acquisition all connected.",
  },
  {
    n: "04",
    title: "Radical Transparency",
    body: "You get full access to dashboards, data, and decision-making. No black boxes, no hidden metrics.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About TECHALA"
        title="We Build Growth Infrastructure."
        text="TECHALA is a customer acquisition infrastructure company based in Islamabad, Pakistan, serving growth-stage businesses globally. A hybrid of RevOps, performance marketing, product builds, and growth consulting."
      />

      <section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 px-4 pb-12 sm:px-5 md:grid-cols-2 md:px-6 md:pb-16">
        <Reveal>
          <div className="glass-card h-full rounded-xl p-5 sm:p-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-error">Not this</p>
            <h2 className="font-display mb-6 text-2xl font-semibold">We are not…</h2>
            <ul className="space-y-4">
              {notThis.map((item) => (
                <li key={item} className="flex items-center gap-3 text-muted">
                  <span className="material-symbols-outlined text-error">close</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="glass-card h-full rounded-xl border-primary/20 p-5 sm:p-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-primary">This is us</p>
            <h2 className="font-display mb-6 text-2xl font-semibold">We are…</h2>
            <ul className="space-y-4">
              {thisIs.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12 sm:px-5 md:px-6 md:pb-16">
        <Reveal>
          <h2 className="font-display mb-4 text-2xl font-bold sm:text-3xl">Why We Built TECHALA</h2>
          <p className="leading-relaxed text-muted">
            We established TECHALA on a simple premise: skip vanity metrics and focus on bottom-line impact. The problem wasn&apos;t budget. It was architecture. Most agencies optimize individual channels. Nobody was building the full infrastructure — positioning, acquisition, conversion, product, and retention that actually compounds.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            That is why we also ship websites, apps, WordPress, Next.js, React, SEO, and marketing systems under one team. Based in Islamabad. Operating globally. Built for businesses that want revenue, not reports.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-12 sm:px-5 md:px-6 md:pb-16">
        <h2 className="font-display mb-8 text-2xl font-bold sm:text-3xl">Our Operating Principles</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {principles.map((item, i) => (
            <Reveal key={item.n} delay={i * 70}>
              <article className="glass-card h-full rounded-xl p-7">
                <p className="mb-3 text-sm font-bold text-primary">{item.n}</p>
                <h3 className="font-display mb-3 text-xl font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-8 sm:px-5 md:px-6">
        <div className="glass-card rounded-xl p-5 sm:p-8">
          <h2 className="font-display mb-4 text-2xl font-semibold">Based in Islamabad. Serving Globally.</h2>
          <p className="text-muted">Second Floor, Ovais Centre 3, Block A, Police Foundation, Islamabad, 46000</p>
          <p className="mt-2 text-muted">{siteEmail} · {sitePhone}</p>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

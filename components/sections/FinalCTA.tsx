import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function FinalCTA() {
  return (
    <section className="px-4 py-14 sm:px-5 md:px-6 md:py-24">
      <Reveal>
        <div className="mx-auto max-w-4xl rounded-2xl border border-outline/30 bg-white px-4 py-10 text-center shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:px-6 sm:py-16 md:px-16">
          <h2 className="font-display mb-4 text-3xl font-bold sm:mb-6 sm:text-4xl md:text-5xl">
            Ready to Build Your Growth Infrastructure?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-[15px] text-muted sm:text-lg">
            We analyse your acquisition system and identify exactly where leads, conversions, and revenue are leaking. Free. 45 minutes.
          </p>
          <div className="mb-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/book"
              className="hover-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 text-sm font-semibold text-white"
            >
              Book a Consultation
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
            <Link
              href="/book-demo"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-outline px-8 py-4 text-sm font-semibold hover:bg-[#F1F5F9]"
            >
              Book a Demo
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-primary">check_circle</span>
              Free
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-primary">check_circle</span>
              No Commitment
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-primary">schedule</span>
              24h Response
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

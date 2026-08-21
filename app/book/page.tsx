"use client";

import PageHero from "@/components/PageHero";
import BookForm from "@/components/BookForm";
import { siteEmail, sitePhone, sitePhoneTel, siteWhatsApp } from "@/lib/data";

export default function BookPage() {
  return (
    <>
      <PageHero
        badge="Free · 45 Minutes · No Obligation"
        title="Book Your Growth Review."
        text="We'll analyse your acquisition system and show you exactly where leads, conversions, and revenue are leaking."
      />
      <section className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-6 px-4 pb-16 sm:px-5 md:px-6 lg:grid-cols-2 lg:gap-8 lg:pb-24">
        <aside className="flex flex-col overflow-hidden rounded-2xl border border-outline/30 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
          <div className="bg-primary px-6 py-7 text-white sm:px-8 sm:py-8">
            <p className="mb-2 text-[11px] font-semibold tracking-[0.22em] text-white/70 uppercase">
              Get in touch
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Talk to us directly
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">
              Prefer a call or WhatsApp? Reach the team — we respond within 24 hours.
            </p>
          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-7">
            <div className="divide-y divide-outline/25">
              <ContactItem
                href={`mailto:${siteEmail}`}
                icon="mail"
                label="Email"
                value={siteEmail}
              />
              <ContactItem
                href={`tel:${sitePhoneTel}`}
                icon="call"
                label="Phone"
                value={sitePhone}
              />
              <ContactItem
                href={siteWhatsApp}
                icon="chat"
                label="WhatsApp"
                value={sitePhone}
                external
              />
              <ContactItem
                icon="location_on"
                label="Studio"
                value="Second Floor, Ovais Centre 3, Block A, Police Foundation, Islamabad"
              />
            </div>

            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 border-t border-outline/20 pt-5 text-sm text-muted">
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
        </aside>

        <BookForm />
      </section>
    </>
  );
}

function ContactItem({
  href,
  icon,
  label,
  value,
  external,
}: {
  href?: string;
  icon: string;
  label: string;
  value: string;
  external?: boolean;
}) {
  const content = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <span className="material-symbols-outlined text-[22px]">{icon}</span>
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-semibold tracking-wider text-muted uppercase">
          {label}
        </span>
        <span className="mt-0.5 block break-all text-sm font-semibold text-foreground">{value}</span>
      </span>
    </>
  );

  const className =
    "flex items-center gap-4 py-4 transition-colors first:pt-0 last:pb-0";

  if (!href) {
    return <div className={className}>{content}</div>;
  }

  return (
    <a
      href={href}
      className={`${className} hover:text-primary`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}

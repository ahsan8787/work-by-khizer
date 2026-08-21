"use client";

import { useEffect, useRef, useState } from "react";
import BookForm from "@/components/BookForm";
import PageHero from "@/components/PageHero";

const types = [
  {
    title: "Business to Business",
    body: "SaaS, agencies, consultancies, or service companies selling to other businesses.",
    tags: ["Lead Generation", "SQLs", "CRM Automation"],
  },
  {
    title: "Business to Consumer",
    body: "Retail brands, local businesses, or service providers selling directly to end consumers.",
    tags: ["Brand Awareness", "Paid Social", "Local SEO"],
  },
  {
    title: "Direct to Consumer",
    body: "Ecommerce brands selling products online — Shopify, TikTok Shop, or multi-channel.",
    tags: ["Meta & TikTok Ads", "Shopify CRO", "Email Retention"],
  },
];

export default function BookDemoPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selected) return;
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selected]);

  function closeForm() {
    setSelected(null);
    cardsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <PageHero
        badge="Book a Demo"
        title="See Exactly How We'd Grow Your Business."
        text="Select your business type below. We'll show you the exact system we'd build — then book a 30-minute demo to walk through it live."
      />
      <section className="mx-auto max-w-[1280px] px-4 pb-12 sm:px-5 md:px-6 md:pb-16">
        <div ref={cardsRef} className="grid scroll-mt-28 grid-cols-1 gap-6 md:grid-cols-3">
          {types.map((item) => {
            const active = selected === item.title;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  if (selected === item.title) closeForm();
                  else setSelected(item.title);
                }}
                className={`glass-card hover-lift rounded-xl p-5 text-left sm:p-8 ${
                  active ? "border-primary ring-2 ring-primary/30" : ""
                }`}
              >
                <h2 className="font-display mb-3 text-2xl font-semibold">{item.title}</h2>
                <p className="mb-6 text-sm leading-relaxed text-muted">{item.body}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-semibold text-[#475569]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {selected ? (
          <div ref={formRef} className="mx-auto mt-8 max-w-xl scroll-mt-28 sm:mt-10">
            <BookForm
              key={selected}
              defaultType={selected}
              title={`Book a demo for ${selected}`}
              onClose={closeForm}
            />
          </div>
        ) : null}
      </section>
    </>
  );
}

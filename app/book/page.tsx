"use client";

import { FormEvent, useState } from "react";
import PageHero from "@/components/PageHero";
import { siteEmail } from "@/lib/data";

export default function BookPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const type = String(data.get("type") || "");
    const spend = String(data.get("spend") || "");
    const challenge = String(data.get("challenge") || "");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nBusiness type: ${type}\nMonthly spend: ${spend}\n\nChallenge:\n${challenge}`,
    );
    window.location.href = `mailto:${siteEmail}?subject=${encodeURIComponent("Growth Review Request")}&body=${body}`;
    setSent(true);
  }

  return (
    <>
      <PageHero
        badge="Free · 45 Minutes · No Obligation"
        title="Book Your Growth Review."
        text="We'll analyse your acquisition system and show you exactly where leads, conversions, and revenue are leaking."
      />
      <form
        onSubmit={onSubmit}
        className="mx-4 mb-16 max-w-xl space-y-4 rounded-2xl border border-outline/30 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:mx-auto sm:mb-24 sm:p-8"
      >
        {sent ? (
          <p className="text-center font-semibold text-primary">
            Request received. We respond within 24 hours.
          </p>
        ) : (
          <>
            <Field label="Full Name" name="name" required />
            <Field label="Business Email" name="email" type="email" required />
            <label className="block text-sm font-semibold">
              Business Type
              <select name="type" required className="mt-2 w-full rounded-lg border border-outline bg-[#F7F8FA] px-4 py-3 font-normal">
                <option value="">Select type</option>
                <option>B2B / Service Business</option>
                <option>Ecommerce / D2C Brand</option>
                <option>Local / Multi-location</option>
                <option>Other</option>
              </select>
            </label>
            <label className="block text-sm font-semibold">
              Monthly Spend
              <select name="spend" required className="mt-2 w-full rounded-lg border border-outline bg-[#F7F8FA] px-4 py-3 font-normal">
                <option value="">Select range</option>
                <option>Under $1,000</option>
                <option>$1,000 – $5,000</option>
                <option>$5,000 – $20,000</option>
                <option>$20,000+</option>
              </select>
            </label>
            <label className="block text-sm font-semibold">
              Biggest Growth Challenge (optional)
              <textarea name="challenge" rows={4} className="mt-2 w-full rounded-lg border border-outline bg-[#F7F8FA] px-4 py-3 font-normal" />
            </label>
            <button className="hover-lift w-full rounded-lg bg-primary py-4 text-sm font-semibold text-white">
              Book My Free Review →
            </button>
            <p className="text-center text-xs text-muted">No spam. 100% free. We respond within 24 hours.</p>
          </>
        )}
      </form>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-lg border border-outline bg-[#F7F8FA] px-4 py-3 font-normal outline-none focus:border-primary"
      />
    </label>
  );
}

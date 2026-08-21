"use client";

import { FormEvent, useState } from "react";
import { siteEmail } from "@/lib/data";

export default function BookForm({
  defaultType,
  title,
  onClose,
}: {
  defaultType?: string;
  title?: string;
  onClose?: () => void;
}) {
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
    <form
      onSubmit={onSubmit}
      className="relative w-full space-y-4 rounded-2xl border border-outline/30 bg-white p-5 pt-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:p-8 sm:pt-8"
    >
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-md hover:bg-primary-container"
          aria-label="Close form"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      ) : null}
      {title ? (
        <p className="pr-12 text-center text-sm font-semibold text-muted">{title}</p>
      ) : null}
      {sent ? (
        <p className="text-center font-semibold text-primary">
          Request received. We respond within 24 hours.
        </p>
      ) : (
        <>
          <Field label="Full Name" name="name" required />
          <Field label="Business Email" name="email" type="email" required />
          {defaultType ? (
            <div>
              <p className="text-sm font-semibold">Business Type</p>
              <input type="hidden" name="type" value={defaultType} />
              <p className="mt-2 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm font-semibold text-primary">
                {defaultType}
              </p>
            </div>
          ) : (
            <label className="block text-sm font-semibold">
              Business Type
              <select
                name="type"
                required
                className="mt-2 w-full rounded-lg border border-outline bg-[#F7F8FA] px-4 py-3 font-normal"
              >
                <option value="">Select type</option>
                <option>Business to Business</option>
                <option>Business to Consumer</option>
                <option>Direct to Consumer</option>
                <option>Other</option>
              </select>
            </label>
          )}
          <label className="block text-sm font-semibold">
            Monthly Spend
            <select
              name="spend"
              required
              className="mt-2 w-full rounded-lg border border-outline bg-[#F7F8FA] px-4 py-3 font-normal"
            >
              <option value="">Select range</option>
              <option>Under $1,000</option>
              <option>$1,000 – $5,000</option>
              <option>$5,000 – $20,000</option>
              <option>$20,000+</option>
            </select>
          </label>
          <label className="block text-sm font-semibold">
            Biggest Growth Challenge (optional)
            <textarea
              name="challenge"
              rows={4}
              className="mt-2 w-full rounded-lg border border-outline bg-[#F7F8FA] px-4 py-3 font-normal"
            />
          </label>
          <button className="hover-lift w-full rounded-lg bg-primary py-4 text-sm font-semibold text-white">
            Book My Free Review →
          </button>
          <p className="text-center text-xs text-muted">No spam. 100% free. We respond within 24 hours.</p>
        </>
      )}
    </form>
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

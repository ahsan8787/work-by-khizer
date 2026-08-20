"use client";

import { FormEvent, useState } from "react";
import PageHero from "@/components/PageHero";
import { sitePhone, sitePhoneTel, siteWhatsApp, siteEmail } from "@/lib/data";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${siteEmail}?subject=${encodeURIComponent("Website enquiry")}&body=${body}`;
    setSent(true);
  }

  return (
    <>
      <PageHero
        badge="Contact"
        title="Let's talk about your growth system."
        text="Islamabad-based. Serving globally. Email, WhatsApp, or the form — we respond within 24 hours."
      />
      <section className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 pb-16 sm:px-5 md:px-6 lg:grid-cols-2 lg:pb-24">
        <div className="space-y-4">
          <a href={`mailto:${siteEmail}`} className="glass-card hover-lift block rounded-xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Email</p>
            <p className="mt-2 break-all font-semibold">{siteEmail}</p>
          </a>
          <a href={`tel:${sitePhoneTel}`} className="glass-card hover-lift block rounded-xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Phone</p>
            <p className="mt-2 font-semibold">{sitePhone}</p>
          </a>
          <a href={siteWhatsApp} className="glass-card hover-lift block rounded-xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">WhatsApp</p>
            <p className="mt-2 font-semibold">Chat with the team</p>
          </a>
          <div className="glass-card rounded-xl p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Office</p>
            <p className="mt-2 leading-relaxed text-muted">
              Second Floor, Ovais Centre 3, Block A, Police Foundation, Islamabad, 46000
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-outline/30 bg-white p-5 sm:p-8">
          {sent ? (
            <p className="font-semibold text-primary">Opening your email client… we respond within 24 hours.</p>
          ) : (
            <>
              <label className="block text-sm font-semibold">
                Full Name
                <input name="name" required className="mt-2 w-full rounded-lg border border-outline bg-[#F7F8FA] px-4 py-3 font-normal outline-none focus:border-primary" />
              </label>
              <label className="block text-sm font-semibold">
                Email
                <input name="email" type="email" required className="mt-2 w-full rounded-lg border border-outline bg-[#F7F8FA] px-4 py-3 font-normal outline-none focus:border-primary" />
              </label>
              <label className="block text-sm font-semibold">
                Message
                <textarea name="message" required rows={5} className="mt-2 w-full rounded-lg border border-outline bg-[#F7F8FA] px-4 py-3 font-normal outline-none focus:border-primary" />
              </label>
              <button className="hover-lift w-full rounded-lg bg-primary py-4 text-sm font-semibold text-white">
                Send Message
              </button>
            </>
          )}
        </form>
      </section>
    </>
  );
}

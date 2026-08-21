import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  siteEmail,
  siteName,
  sitePhone,
  sitePhoneTel,
  siteWhatsApp,
} from "@/lib/data";

const solutions = [
  { href: "/solutions/lead-generation", label: "Lead Generation" },
  { href: "/solutions/ecommerce", label: "Ecommerce Growth" },
  { href: "/solutions/local-growth", label: "Local Growth" },
  { href: "/services", label: "IT & Digital Services" },
];

const company = [
  { href: "/about", label: "About Us" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative mt-6 w-full overflow-hidden border-t border-outline/20 bg-gradient-to-b from-white/70 to-[#e7f7f6] pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:mt-10 md:pb-8">
      <div className="pointer-events-none absolute -top-24 right-[-8%] h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-80 w-80 rounded-full bg-[#89f5e7]/25 blur-3xl" />

      <div className="relative mx-auto max-w-[1280px] px-4 pt-10 sm:px-5 md:px-6 md:pt-16">
        <div className="mb-12 flex flex-col gap-6 overflow-hidden rounded-[1.75rem] bg-primary px-5 py-7 text-white shadow-[0_24px_60px_rgba(0,104,95,0.22)] sm:px-8 sm:py-8 md:mb-16 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="max-w-xl">
            <p className="mb-2 text-[11px] font-semibold tracking-[0.22em] text-white/70 uppercase">
              We humanize technology
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to build something that actually converts?
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/85">
              <span className="inline-flex items-center gap-2">
                <span className="material-symbols-outlined text-base">check_circle</span>
                Free
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="material-symbols-outlined text-base">check_circle</span>
                No Commitment
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="material-symbols-outlined text-base">schedule</span>
                24h Response
              </span>
            </div>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/book"
              className="hover-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary"
            >
              Book a consultation
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
            <a
              href={siteWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/16"
            >
              WhatsApp us
            </a>
          </div>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-10 md:mb-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="mb-5 inline-block">
              <Image
                src="/brand/logo.png"
                alt="TECHALA"
                width={200}
                height={62}
                className="h-12 w-auto sm:h-14"
              />
            </Link>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-muted">
              Intelligent digital solutions crafted with precision and clarity for
              modern enterprises.
            </p>
            <div className="flex gap-3">
              <SocialLink href="#" label="LinkedIn">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
                </svg>
              </SocialLink>
              <SocialLink href="#" label="Instagram">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.64.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84ZM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4Zm6.41-11.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44Z" />
                </svg>
              </SocialLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:col-span-4">
            <FooterColumn title="Solutions" links={solutions} />
            <FooterColumn title="Company" links={company} />
          </div>

          <div className="lg:col-span-4">
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-primary uppercase">
              Contact
            </p>
            <div className="rounded-2xl border border-outline/30 bg-white/80 p-2 shadow-[0_12px_30px_rgba(0,104,95,0.06)] backdrop-blur-md">
              <ContactRow
                href={`mailto:${siteEmail}`}
                icon="mail"
                label="Email"
                value={siteEmail}
              />
              <ContactRow
                href={`tel:${sitePhoneTel}`}
                icon="call"
                label="Phone"
                value={sitePhone}
              />
              <ContactRow icon="location_on" label="Studio" value="Islamabad, Pakistan" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-primary/10 py-6 text-center text-xs text-muted sm:text-sm md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} {siteName}. We humanize technology.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/book-demo" className="transition-colors hover:text-primary">
              Book a Demo
            </Link>
            <Link href="/contact" className="transition-colors hover:text-primary">
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="mb-5 text-xs font-bold tracking-[0.2em] text-primary uppercase">{title}</p>
      <ul className="flex flex-col gap-3 text-sm text-muted">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex items-center gap-1 transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactRow({
  href,
  icon,
  label,
  value,
}: {
  href?: string;
  icon: string;
  label: string;
  value: string;
}) {
  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-semibold tracking-wider text-muted uppercase">
          {label}
        </span>
        <span className="block break-all text-sm font-semibold text-foreground">{value}</span>
      </span>
    </>
  );

  const className =
    "flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-primary/5";

  if (!href) {
    return <div className={className}>{content}</div>;
  }

  return (
    <a href={href} className={className}>
      {content}
    </a>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="hover-lift inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline/40 bg-white text-primary shadow-sm hover:border-primary/40 hover:bg-primary hover:text-white"
    >
      {children}
    </a>
  );
}

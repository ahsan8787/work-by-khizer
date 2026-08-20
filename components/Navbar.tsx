"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b pt-[env(safe-area-inset-top)] backdrop-blur-md transition-all duration-500 ${
        scrolled
          ? "border-outline/40 bg-white/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
          : "border-outline/20 bg-white/70 shadow-none"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:h-20 sm:px-5 md:px-6">
        <Link href="/" className="flex shrink-0 items-center hover:opacity-80" onClick={() => setOpen(false)}>
          <Image
            src="/brand/logo.png"
            alt="TECHALA"
            width={160}
            height={48}
            className="h-8 w-auto sm:h-10"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`pb-1 text-sm font-semibold tracking-wide transition-colors duration-300 ${
                  active
                    ? "border-b-2 border-primary text-primary"
                    : "text-muted hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link href="/book-demo" className="text-sm font-semibold text-foreground hover:text-primary">
            Book a Demo
          </Link>
          <Link
            href="/book"
            className="hover-lift rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-container"
          >
            Schedule a Consultation
          </Link>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="material-symbols-outlined text-3xl">{open ? "close" : "menu"}</span>
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto border-t border-outline/30 bg-white px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:hidden">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-outline/20 py-3.5 text-base font-semibold text-foreground"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/book-demo" className="py-3.5 text-base font-semibold" onClick={() => setOpen(false)}>
              Book a Demo
            </Link>
            <Link
              href="/book"
              className="mt-2 rounded-lg bg-primary px-6 py-3.5 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Schedule a Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

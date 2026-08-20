import type { ReactNode } from "react";

export default function PageHero({
  badge,
  title,
  text,
}: {
  badge?: string;
  title: ReactNode;
  text?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-[calc(6rem+env(safe-area-inset-top))] pb-8 text-center sm:px-5 sm:pt-32 sm:pb-12 md:px-6 md:pt-36">
      {badge && (
        <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full bg-[#F1F5F9] px-3 py-1.5 text-xs font-semibold text-[#475569] sm:mb-6 sm:px-4 sm:py-2 sm:text-sm">
          <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
          {badge}
        </div>
      )}
      <h1 className="font-display text-[clamp(1.5rem,7vw,3rem)] font-bold tracking-tight break-words sm:text-4xl md:text-5xl">{title}</h1>
      {text && (
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-muted sm:mt-6 sm:text-lg">
          {text}
        </p>
      )}
    </div>
  );
}

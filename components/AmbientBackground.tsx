export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="blob top-[-8%] right-[-8%] h-[240px] w-[240px] bg-[#89f5e7]/35 sm:h-[420px] sm:w-[420px]" />
      <div
        className="blob bottom-[-12%] left-[-10%] h-[260px] w-[260px] bg-[#c4e7ff]/40 sm:h-[480px] sm:w-[480px]"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="blob top-[40%] left-[40%] hidden h-[280px] w-[280px] bg-primary/10 sm:block"
        style={{ animationDelay: "-11s" }}
      />
    </div>
  );
}

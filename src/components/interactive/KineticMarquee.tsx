import { CAPABILITY_MARQUEE } from "../../data/portfolioData";

export function KineticMarquee() {
  const repeated = [...CAPABILITY_MARQUEE, ...CAPABILITY_MARQUEE];

  return (
    <section
      aria-label="Core engineering capabilities"
      className="marquee-wrapper overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--bg-recessed)]/50 py-3.5 transition-colors duration-200"
    >
      <div className="marquee-track flex items-center gap-6 px-4">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center gap-6">
            <span className="font-mono text-xs font-medium tracking-wide text-[var(--text-secondary)]">
              {item}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-indigo)] opacity-70"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

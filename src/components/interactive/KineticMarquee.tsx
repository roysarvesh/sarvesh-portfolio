const MARQUEE_ITEMS = [
  "DIAMOND LEAGUE · 27,029 GOOGLE SKILLS PTS",
  "81 VERIFIED GOOGLE CLOUD & DEV BADGES",
  "CELONIS RISING STAR TECH & BIZ",
  "OCI 2025 GENAI & DATA SCIENCE PRO",
  "ALTERYX CORE & SPARKED ETL",
  "37 AUTOMATED CODEBASE DELTA CI REPOS",
  "B.TECH CSE · LINGAYA'S VIDYAPEETH '25",
  "5-STAR HACKERRANK SQL (ADVANCED)",
];

export function KineticMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Verified credentials ticker"
      className="marquee-wrapper relative overflow-hidden border-b border-white/[0.08] bg-[#121216]/70 py-2.5"
    >
      <div className="marquee-track flex items-center gap-6">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-6 whitespace-nowrap font-mono text-[11px] tracking-wider text-zinc-400"
          >
            <span className={idx % 2 === 0 ? "text-emerald-400" : "text-indigo-400"}>
              ◆
            </span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

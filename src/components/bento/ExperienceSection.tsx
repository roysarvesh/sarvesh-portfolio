import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CAREER_MILESTONES, MILESTONE_KEY_VALUES } from "../../data/portfolioData";

function MilestoneArtwork({ index }: { index: number }) {
  const motifs = [
    // 0: ThirdEye AI Agentic Nodes
    <svg key="art-0" viewBox="0 0 220 140" className="h-32 w-full" aria-hidden="true">
      <circle cx="55" cy="70" r="22" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
      <circle cx="165" cy="44" r="18" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
      <circle cx="165" cy="96" r="18" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
      <path d="M77 66 L147 46 M77 74 L147 94" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
      <text x="55" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111319" fontFamily="JetBrains Mono, monospace">AGENT</text>
      <text x="165" y="48" textAnchor="middle" fontSize="9" fontWeight="700" fill="#047857" fontFamily="JetBrains Mono, monospace">MCP</text>
      <text x="165" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fill="#4338CA" fontFamily="JetBrains Mono, monospace">CV</text>
    </svg>,
    // 1: Celonis & Alteryx Flow
    <svg key="art-1" viewBox="0 0 220 140" className="h-32 w-full" aria-hidden="true">
      <rect x="24" y="50" width="48" height="40" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
      <rect x="86" y="34" width="48" height="72" rx="8" fill="#F8FAFC" stroke="#111319" strokeWidth="2" />
      <rect x="148" y="50" width="48" height="40" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
      <path d="M72 70 L86 70 M134 70 L148 70" stroke="#64748B" strokeWidth="2" />
      <text x="110" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111319" fontFamily="JetBrains Mono, monospace">ETL</text>
    </svg>,
    // 2: Google Cloud Diamond Trophy
    <svg key="art-2" viewBox="0 0 220 140" className="h-32 w-full" aria-hidden="true">
      <polygon points="110,22 156,54 110,116 64,54" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.2" />
      <line x1="64" y1="54" x2="156" y2="54" stroke="#4F46E5" strokeWidth="1.5" />
      <text x="110" y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill="#111319" fontFamily="JetBrains Mono, monospace">43 BADGES</text>
    </svg>,
    // 3: Open Source Commit Graph
    <svg key="art-3" viewBox="0 0 220 140" className="h-32 w-full" aria-hidden="true">
      <line x1="36" y1="70" x2="184" y2="70" stroke="#CBD5E1" strokeWidth="3" />
      <circle cx="56" cy="70" r="10" fill="#4F46E5" />
      <circle cx="110" cy="70" r="10" fill="#10B981" />
      <circle cx="164" cy="70" r="10" fill="#4F46E5" />
      <text x="110" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111319" fontFamily="JetBrains Mono, monospace">33 PUBLIC REPOS</text>
    </svg>,
  ];
  return motifs[index % motifs.length];
}

export function ExperienceSection() {
  return (
    <section
      id="milestones"
      className="bg-[#111217] py-16 text-white sm:py-24"
      aria-labelledby="milestones-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header Split */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <h2
              id="milestones-heading"
              className="text-5xl font-light tracking-[-0.03em] text-white sm:text-6xl"
            >
              <span className="block">Career</span>
              <span className="block font-serif italic font-normal text-zinc-200">
                milestones.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-6 md:col-span-6">
            {MILESTONE_KEY_VALUES.map((kv) => (
              <div key={kv.label}>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                  {kv.label}
                </p>
                <p className="mt-1 text-base font-bold text-white sm:text-lg">{kv.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Alternating 2-Column Milestone Rows */}
        <div className="mt-14 space-y-14">
          {CAREER_MILESTONES.map((item, idx) => {
            const flip = idx % 2 === 1;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12"
              >
                {/* White-Card Geometric Artwork */}
                <div className={`md:col-span-5 ${flip ? "md:order-2" : "md:order-1"}`}>
                  <div className="flex items-center justify-center rounded-3xl bg-white p-8 shadow-xl">
                    <MilestoneArtwork index={idx} />
                  </div>
                </div>

                {/* Milestone Copy & Dark Outlined Pills */}
                <div className={`md:col-span-7 ${flip ? "md:order-1" : "md:order-2"}`}>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
                    {item.year} · {item.organization}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{item.title}</h3>
                  <p className="mt-3 max-w-[65ch] text-base leading-[1.65] text-zinc-300">
                    {item.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.pills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs font-medium text-zinc-200"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  {item.verifyUrl ? (
                    <a
                      href={item.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#111217]"
                    >
                      <span>{item.verifyLabel || "Verify"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

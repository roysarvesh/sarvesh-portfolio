import { motion } from "framer-motion";
import { ArrowUpRight, Coffee, Cpu, Database, Eye } from "lucide-react";
import { ALSO_GOOD_AT_PILLS, CAPABILITY_CARDS } from "../../data/portfolioData";

export function CapabilitiesSection() {
  const getIcon = (id: string) => {
    if (id === "cup-agentic") return <Cpu className="h-5 w-5" />;
    if (id === "cup-data") return <Database className="h-5 w-5" />;
    return <Eye className="h-5 w-5" />;
  };

  return (
    <section
      id="stack"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-24"
      aria-labelledby="cup-heading"
    >
      <div className="flex flex-col items-center text-center">
        <h2
          id="cup-heading"
          className="flex flex-wrap items-center justify-center gap-2.5 text-4xl font-light tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl"
        >
          <span>My cup of</span>
          <span className="font-serif italic font-normal">tea</span>
          <Coffee className="h-8 w-8 text-[var(--text-muted)]" aria-hidden="true" />
        </h2>
        <p className="mt-3 max-w-md text-base leading-[1.65] text-[var(--text-secondary)]">
          Three ways I help teams ship intelligent systems. Hover a card to see what&apos;s
          involved.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {CAPABILITY_CARDS.map((card, idx) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.28, delay: idx * 0.06 }}
            className="group relative flex h-[300px] flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 shadow-cardLight dark:shadow-cardDark"
          >
            {/* Visual Header Thumbnail */}
            <div className="flex items-center justify-between">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                  card.accent === "emerald"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-[var(--accent-emerald)]"
                    : "border-indigo-500/30 bg-indigo-500/10 text-[var(--accent-indigo)]"
                }`}
              >
                {getIcon(card.id)}
              </div>
              <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                {card.previewLabel}
              </span>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">{card.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {card.subtitle}
              </p>
            </div>

            {/* Hover Dark Overlay Revealing Skill Pills + ↗ */}
            <div className="absolute inset-0 z-20 flex flex-col justify-between bg-[#111217] p-7 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  {card.title}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {card.hoverPills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-medium text-white"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ALSO GOOD AT Pill Rows */}
      <div className="mt-12 flex flex-col items-center text-center">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          ALSO GOOD AT
        </p>
        <div className="mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-2">
          {ALSO_GOOD_AT_PILLS.map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

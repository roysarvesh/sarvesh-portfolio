import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Database, Eye, Layers } from "lucide-react";
import { TECHNICAL_PILLARS } from "../../data/portfolioData";
import type { PillarCategory } from "../../types/portfolio";
import { SpotlightCard } from "../layout/SpotlightCard";

const FILTER_OPTIONS: { id: PillarCategory; label: string }[] = [
  { id: "all", label: "All Pillars" },
  { id: "agentic", label: "Agentic AI & GenAI" },
  { id: "data", label: "Celonis, Alteryx & Cloud" },
  { id: "vision", label: "OpenCV, ML & React" },
];

export function TechnicalPillarsBento() {
  const [filter, setFilter] = useState<PillarCategory>("all");

  const visiblePillars =
    filter === "all"
      ? TECHNICAL_PILLARS
      : TECHNICAL_PILLARS.filter((pillar) => pillar.category === filter);

  const getIcon = (category: PillarCategory) => {
    if (category === "agentic") return <Cpu className="h-4 w-4" aria-hidden="true" />;
    if (category === "data") return <Database className="h-4 w-4" aria-hidden="true" />;
    if (category === "vision") return <Eye className="h-4 w-4" aria-hidden="true" />;
    return <Layers className="h-4 w-4" aria-hidden="true" />;
  };

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      aria-labelledby="capabilities-heading"
    >
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-indigo)]">
            Capabilities &amp; Technical Matrix
          </p>
          <h2
            id="capabilities-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            Core AI, Data Engineering &amp; Vision Stack
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
            Filter engineering capabilities across multi-agent orchestration, enterprise process
            mining, GCP/Firebase infrastructure, and OpenCV deep learning systems.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter technical capabilities"
          className="flex flex-wrap gap-1.5"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-indigo-600/40 bg-indigo-500/10 text-indigo-800 dark:border-indigo-400/40 dark:bg-indigo-500/15 dark:text-indigo-200"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {visiblePillars.map((pillar, idx) => (
          <motion.div
            key={pillar.id}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.2, delay: idx * 0.03 }}
            className={filter === "all" ? pillar.colSpan : "lg:col-span-12"}
          >
            <SpotlightCard accent={pillar.accent} className="h-full p-5 sm:p-6">
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${
                        pillar.accent === "emerald"
                          ? "border-emerald-500/30 bg-emerald-500/15 text-[var(--accent-emerald)]"
                          : "border-indigo-500/30 bg-indigo-500/15 text-[var(--accent-indigo)]"
                      }`}
                    >
                      {getIcon(pillar.category)}
                    </div>
                    <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      {pillar.badgeText}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] font-medium text-[var(--accent-indigo)]">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pillar.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pillar.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium ${
                          pillar.accent === "emerald"
                            ? "border-emerald-600/25 bg-emerald-500/10 text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200"
                            : "border-indigo-600/25 bg-indigo-500/10 text-indigo-900 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-[var(--border-hairline)] pt-3.5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Verified Repository Evidence
                  </p>
                  {pillar.highlightedModules.map((mod) => (
                    <p
                      key={mod}
                      className="font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]"
                    >
                      · {mod}
                    </p>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

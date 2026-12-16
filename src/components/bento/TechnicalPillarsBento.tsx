import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Cpu, Database, Workflow } from "lucide-react";
import { TECHNICAL_PILLARS } from "../../data/portfolioData";
import type { PillarCategory } from "../../types/portfolio";
import { SpotlightCard } from "../layout/SpotlightCard";

const FILTER_TABS: { id: PillarCategory; label: string }[] = [
  { id: "all", label: "All Pillars (3)" },
  { id: "agentic-ai", label: "Agentic AI & GenAI" },
  { id: "data-process", label: "Data Eng & Process Mining" },
  { id: "vision-ml", label: "AI/ML & Computer Vision" },
];

function getPillarIcon(id: string) {
  if (id === "agentic-ai") return Bot;
  if (id === "data-process") return Database;
  return Cpu;
}

interface TechnicalPillarsBentoProps {
  onInteract?: () => void;
}

export function TechnicalPillarsBento({ onInteract }: TechnicalPillarsBentoProps) {
  const [activeFilter, setActiveFilter] = useState<PillarCategory>("all");

  const visiblePillars =
    activeFilter === "all"
      ? TECHNICAL_PILLARS
      : TECHNICAL_PILLARS.filter((p) => p.id === activeFilter);

  return (
    <section id="pillars" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col justify-between gap-4 xl:flex-row xl:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
              FIG_003 // TECHNICAL ARCHITECTURE &amp; CORE PILLARS
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Production Engineering Stack
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Filter by engineering domain to inspect toolchains, architectural patterns,
              and verified production proofs—no arbitrary percentage bars.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter technical pillars"
            className="flex flex-wrap gap-1 rounded-xl border border-white/[0.08] bg-[#121216] p-1 sm:flex-nowrap"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`pillar-filter-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveFilter(tab.id);
                    onInteract?.();
                  }}
                  className={`relative whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                    isSelected ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="pillarFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg border border-indigo-500/40 bg-indigo-500/20"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div
          className={`mt-8 grid grid-cols-1 gap-4 ${
            activeFilter === "all" ? "lg:grid-cols-2" : "lg:grid-cols-1"
          }`}
        >
          {visiblePillars.map((pillar, index) => {
            const Icon = getPillarIcon(pillar.id);
            const isEmerald = pillar.accent === "emerald";

            return (
              <motion.div
                key={pillar.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={activeFilter === "all" ? pillar.spanClass ?? "" : ""}
              >
                <SpotlightCard accent={pillar.accent} className="h-full p-6">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="min-w-0 space-y-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                            isEmerald
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                              : "border-indigo-500/30 bg-indigo-500/10 text-indigo-400"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span
                          className={`font-mono text-[11px] uppercase tracking-wider ${
                            isEmerald ? "text-emerald-400" : "text-indigo-400"
                          }`}
                        >
                          {pillar.tag}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold text-zinc-50">
                        {pillar.title}
                      </h3>
                      <p className="text-sm font-medium text-zinc-300">
                        {pillar.headline}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {pillar.proofPoints.map((proof) => (
                        <div
                          key={proof.label}
                          className="rounded-xl border border-white/[0.08] bg-[#09090B] px-3 py-2"
                        >
                          <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            {proof.label}
                          </div>
                          <div
                            className={`mt-0.5 font-mono text-xs font-semibold ${
                              isEmerald ? "text-emerald-300" : "text-indigo-300"
                            }`}
                          >
                            {proof.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="mt-3 max-w-4xl text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>

                  {/* Core Skills Chips */}
                  <div className="mt-5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Core Capabilities
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {pillar.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className={`rounded-lg border px-2.5 py-1 font-mono text-xs ${
                            isEmerald
                              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-200"
                              : "border-indigo-500/25 bg-indigo-500/10 text-indigo-200"
                          }`}
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Toolchains & Architectural Patterns */}
                  <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-4 md:grid-cols-2">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Primary Toolchain
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {pillar.toolchains.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md border border-white/[0.08] bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        <Workflow className="h-3 w-3" />
                        <span>Verified Architectural Patterns</span>
                      </div>
                      <ul className="mt-2 space-y-1.5">
                        {pillar.architecturalPatterns.map((pattern) => (
                          <li
                            key={pattern}
                            className="text-xs leading-relaxed text-zinc-300"
                          >
                            <span className="mr-1.5 font-mono text-zinc-500">&gt;</span>
                            {pattern}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Cpu, Database, Eye } from "lucide-react";
import { CAPABILITY_GROUPS } from "../../data/portfolioData";
import { SpotlightCard } from "../layout/SpotlightCard";

export function CapabilitiesSection() {
  const getGroupIcon = (id: string) => {
    if (id === "cap-agentic") return <Cpu className="h-5 w-5" aria-hidden="true" />;
    if (id === "cap-data") return <Database className="h-5 w-5" aria-hidden="true" />;
    return <Eye className="h-5 w-5" aria-hidden="true" />;
  };

  return (
    <section
      id="stack"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-24"
      aria-labelledby="stack-heading"
    >
      <div className="mb-10 max-w-[65ch]">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-indigo)]">
          Core Stack &amp; Capabilities
        </p>
        <h2
          id="stack-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
        >
          Focused Engineering Disciplines
        </h2>
        <p className="mt-3 text-base leading-[1.65] text-[var(--text-secondary)]">
          Organized by system boundary—spanning agent orchestration, operational data engineering,
          and computer vision software.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {CAPABILITY_GROUPS.map((group, idx) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.25, delay: idx * 0.05 }}
          >
            <SpotlightCard accent={group.accent} className="h-full p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                    group.accent === "emerald"
                      ? "border-emerald-500/30 bg-emerald-500/15 text-[var(--accent-emerald)]"
                      : "border-indigo-500/30 bg-indigo-500/15 text-[var(--accent-indigo)]"
                  }`}
                >
                  {getGroupIcon(group.id)}
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{group.title}</h3>
              </div>

              <p className="mt-3 text-base leading-[1.65] text-[var(--text-secondary)]">
                {group.summary}
              </p>

              <dl className="mt-6 space-y-4 border-t border-[var(--border-hairline)] pt-5">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <dt className="text-sm font-semibold text-[var(--text-primary)]">
                      {item.name}
                    </dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.context}
                    </dd>
                  </div>
                ))}
              </dl>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

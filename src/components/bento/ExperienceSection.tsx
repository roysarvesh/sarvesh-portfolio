import { motion } from "framer-motion";
import { BriefcaseBusiness, Building2, Calendar, GraduationCap, MapPin } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "../../data/portfolioData";
import { renderWithInlineCode } from "../../utils/inlineCode";
import { SpotlightCard } from "../layout/SpotlightCard";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      aria-labelledby="experience-heading"
    >
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-indigo)]">
            Career &amp; Engineering Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            Production Roles &amp; Applied Internships
          </h2>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200">
          <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>ThirdEye AI (A JBM Group Company) · Oct 2026 – Present</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {EXPERIENCE_TIMELINE.map((entry, index) => {
          const isCurrent = entry.status === "Current Role";
          const colSpan = isCurrent ? "lg:col-span-6" : "lg:col-span-3";

          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.2, delay: index * 0.03 }}
              className={colSpan}
            >
              <SpotlightCard accent={entry.accent} className="h-full p-5 sm:p-6">
                <div className="flex h-full flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                          isCurrent
                            ? "border-indigo-600/35 bg-indigo-500/10 text-indigo-800 dark:border-indigo-400/35 dark:bg-indigo-500/15 dark:text-indigo-200"
                            : entry.accent === "emerald"
                              ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200"
                              : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {isCurrent ? (
                          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          </span>
                        ) : null}
                        {entry.status}
                      </span>

                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--text-muted)]">
                        <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                        {entry.period}
                      </span>
                    </div>

                    <div className="mt-4 flex items-start gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          entry.accent === "emerald"
                            ? "border-emerald-500/30 bg-emerald-500/15 text-[var(--accent-emerald)]"
                            : "border-indigo-500/30 bg-indigo-500/15 text-[var(--accent-indigo)]"
                        }`}
                      >
                        {isCurrent ? (
                          <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <GraduationCap className="h-5 w-5" aria-hidden="true" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-base font-bold leading-snug text-[var(--text-primary)] sm:text-lg">
                          {entry.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-[var(--accent-indigo)]">
                          {entry.organization}
                          {entry.parentGroup ? (
                            <span className="text-[var(--text-secondary)] font-normal">
                              {" "}
                              ({entry.parentGroup})
                            </span>
                          ) : null}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {renderWithInlineCode(entry.summary)}
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-[var(--border-hairline)] pt-4">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                      <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{entry.location}</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {entry.focusAreas.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

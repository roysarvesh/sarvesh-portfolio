import { motion } from "framer-motion";
import { ArrowUpRight, Award, BriefcaseBusiness, Calendar } from "lucide-react";
import { CREDENTIALS, EXPERIENCE_ITEMS } from "../../data/portfolioData";
import { SpotlightCard } from "../layout/SpotlightCard";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-24"
      aria-labelledby="experience-heading"
    >
      <div className="mb-10 max-w-[65ch]">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-indigo)]">
          Experience &amp; Credentials
        </p>
        <h2
          id="experience-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
        >
          Engineering Timeline
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {EXPERIENCE_ITEMS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.25, delay: idx * 0.05 }}
          >
            <SpotlightCard
              accent={item.isCurrent ? "indigo" : "emerald"}
              className="h-full p-6 sm:p-8"
            >
              <div className="flex h-full flex-col justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                        item.isCurrent
                          ? "border-indigo-600/35 bg-indigo-500/10 text-indigo-800 dark:border-indigo-400/35 dark:bg-indigo-500/15 dark:text-indigo-200"
                          : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                      }`}
                    >
                      <BriefcaseBusiness className="h-3 w-3 shrink-0" aria-hidden="true" />
                      {item.isCurrent ? "Current Role" : "Internship"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                      <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--accent-indigo)]">
                    {item.organization}
                  </p>
                  <p className="mt-3 max-w-[65ch] text-base leading-[1.65] text-[var(--text-secondary)]">
                    {item.summary}
                  </p>
                </div>

                <p className="border-t border-[var(--border-hairline)] pt-4 font-mono text-xs text-[var(--text-muted)]">
                  {item.location}
                </p>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="flex items-center gap-2 border-b border-[var(--border-hairline)] pb-4">
          <Award className="h-4 w-4 text-[var(--accent-emerald)]" aria-hidden="true" />
          <h3 className="text-base font-bold text-[var(--text-primary)]">
            Verified Cloud &amp; Technical Credentials
          </h3>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {CREDENTIALS.map((cred) => (
            <div key={cred.id} className="space-y-1">
              <p className="text-sm font-bold text-[var(--text-primary)]">{cred.title}</p>
              <p className="font-mono text-xs font-medium text-[var(--accent-indigo)]">
                {cred.issuer}
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{cred.detail}</p>
              {cred.url ? (
                <a
                  href={cred.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 pt-1 font-mono text-xs font-semibold text-[var(--accent-emerald)] hover:underline"
                >
                  <span>Verify</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

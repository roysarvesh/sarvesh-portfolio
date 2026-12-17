import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, BadgeCheck, Code2, ShieldCheck, Trophy } from "lucide-react";
import {
  CLOUD_CREDENTIALS,
  GOOGLE_SKILL_BADGES,
  PORTAL_STATS,
  PROFILE,
} from "../../data/portfolioData";
import { SpotlightCard } from "../layout/SpotlightCard";

interface CodeforcesInfo {
  rating?: number;
  maxRating?: number;
  rank?: string;
}

const CRED_FILTERS = ["All", "Google Cloud & AI", "Google Developer", "Enterprise & Algorithms"] as const;

export function QualificationsVault() {
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof CRED_FILTERS)[number]>("All");
  const [cfData, setCfData] = useState<CodeforcesInfo | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://codeforces.com/api/user.info?handles=${PROFILE.codeforcesHandle}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (payload?.status === "OK" && Array.isArray(payload.result) && payload.result[0]) {
          const user = payload.result[0];
          setCfData({
            rating: user.rating,
            maxRating: user.maxRating,
            rank: user.rank,
          });
        }
      })
      .catch(() => {
        // Keep clean fallback if API is blocked/offline
      });

    return () => controller.abort();
  }, []);

  const filteredCredentials =
    selectedFilter === "All"
      ? CLOUD_CREDENTIALS
      : CLOUD_CREDENTIALS.filter((cred) => cred.category === selectedFilter);

  return (
    <section
      id="credentials"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      aria-labelledby="credentials-heading"
    >
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-indigo)]">
            Cloud, Developer &amp; Algorithmic Credentials
          </p>
          <h2
            id="credentials-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            Google Skills, OCI &amp; Competitive Profiles
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter credentials category"
          className="flex flex-wrap gap-1.5"
        >
          {CRED_FILTERS.map((category) => {
            const active = selectedFilter === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedFilter(category)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-indigo-600/40 bg-indigo-500/10 text-indigo-800 dark:border-indigo-400/40 dark:bg-indigo-500/15 dark:text-indigo-200"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PORTAL_STATS.map((portal, index) => {
          const isCf = portal.id === "portal-codeforces";
          const cfValue =
            isCf && cfData?.rating
              ? `${cfData.rating}${cfData.rank ? ` (${cfData.rank})` : ""}`
              : portal.primaryMetricValue;
          const cfTier =
            isCf && cfData?.maxRating
              ? `Peak Rating: ${cfData.maxRating} · Live API Verified`
              : portal.tierOrRank;

          return (
            <motion.div
              key={portal.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.2, delay: index * 0.03 }}
            >
              <SpotlightCard accent={portal.accent} className="h-full p-5 sm:p-6">
                <div className="flex h-full flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                          portal.accent === "emerald"
                            ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200"
                            : "border-indigo-600/30 bg-indigo-500/10 text-indigo-800 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200"
                        }`}
                      >
                        {isCf ? (
                          <Code2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                        ) : (
                          <Trophy className="h-3 w-3 shrink-0" aria-hidden="true" />
                        )}
                        {cfTier}
                      </span>

                      <a
                        href={portal.profileUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${portal.platform}`}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    <h3 className="mt-3 text-base font-bold text-[var(--text-primary)]">
                      {portal.platform}
                    </h3>
                    <p className="font-mono text-[11px] text-[var(--text-muted)] break-all sm:break-words">
                      {portal.handle}
                    </p>

                    <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/70 p-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        {isCf && cfData?.rating ? "Live Rating" : portal.primaryMetricLabel}
                      </p>
                      <p className="mt-0.5 text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
                        {cfValue}
                      </p>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {portal.secondaryMetric}
                    </p>
                  </div>

                  <ul className="space-y-1.5 border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--text-secondary)]">
                    {portal.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <BadgeCheck
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            portal.accent === "emerald"
                              ? "text-[var(--accent-emerald)]"
                              : "text-[var(--accent-indigo)]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredCredentials.map((cred) => (
          <SpotlightCard key={cred.id} accent={cred.accent} className="p-5">
            <div className="flex h-full flex-col justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-secondary)]">
                    <ShieldCheck className="h-3 w-3 text-[var(--accent-emerald)]" aria-hidden="true" />
                    {cred.badge}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    {cred.dateOrStatus}
                  </span>
                </div>

                <h3 className="mt-3 text-sm font-bold leading-snug text-[var(--text-primary)] sm:text-base">
                  {cred.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[var(--accent-indigo)]">
                  {cred.issuer}
                </p>

                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {cred.highlights.map((hl) => (
                    <li key={hl}>· {hl}</li>
                  ))}
                </ul>
              </div>

              {cred.verifyUrl ? (
                <a
                  href={cred.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 border-t border-[var(--border-hairline)] pt-3 text-xs font-semibold text-[var(--accent-indigo)] hover:underline"
                >
                  <span>Verify Public Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </SpotlightCard>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-cardLight dark:shadow-cardDark sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-[var(--accent-indigo)]" aria-hidden="true" />
            <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
              Selected Google Cloud Skill Badges (43 Completed Labs)
            </h3>
          </div>
          <a
            href={PROFILE.googleSkillsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-indigo)] hover:underline"
          >
            <span>View All 43 Badges</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {GOOGLE_SKILL_BADGES.map((badge) => (
            <div
              key={badge.id}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/65 p-3"
            >
              <p
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  badge.accent === "emerald"
                    ? "text-[var(--accent-emerald)]"
                    : "text-[var(--accent-indigo)]"
                }`}
              >
                {badge.track}
              </p>
              <p className="mt-1 text-xs font-medium leading-snug text-[var(--text-primary)]">
                {badge.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

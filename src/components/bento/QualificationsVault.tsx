import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import {
  ENTERPRISE_CERTIFICATIONS,
  GOOGLE_DEV_BADGES,
  GOOGLE_DEV_SUMMARY,
  GOOGLE_SKILLS_BADGES,
  GOOGLE_SKILLS_SUMMARY,
  PROFILE,
} from "../../data/portfolioData";
import { SpotlightCard } from "../layout/SpotlightCard";

interface CodeforcesInfo {
  rating?: number;
  maxRating?: number;
  rank?: string;
  maxRank?: string;
}

interface QualificationsVaultProps {
  onInteract?: () => void;
}

export function QualificationsVault({ onInteract }: QualificationsVaultProps) {
  const [skillsExpanded, setSkillsExpanded] = useState(false);
  const [skillsCategory, setSkillsCategory] = useState<string>("All");
  const [devExpanded, setDevExpanded] = useState(false);
  const [devCategory, setDevCategory] = useState<string>("All");
  const [cfStats, setCfStats] = useState<CodeforcesInfo | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCodeforces() {
      try {
        const res = await fetch(
          `https://codeforces.com/api/user.info?handles=${PROFILE.codeforcesHandle}`,
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const json = await res.json();
        if (json?.status === "OK" && Array.isArray(json.result) && json.result[0]) {
          const user = json.result[0];
          setCfStats({
            rating: user.rating,
            maxRating: user.maxRating,
            rank: user.rank,
            maxRank: user.maxRank,
          });
        }
      } catch {
        // Silent graceful fallback if blocked or rate-limited
      }
    }

    void fetchCodeforces();
    return () => controller.abort();
  }, []);

  const skillsCategories = [
    "All",
    "Serverless & Cloud Run",
    "Data & BigQuery",
    "Agentic AI & Gemini",
    "Cloud Security & Network",
    "Responsible AI & DL",
    "Legacy Track",
  ];

  const devCategories = [
    "All",
    "AI & Agents",
    "TensorFlow & Vision",
    "Communities & Events",
    "Android & Kotlin",
    "Program Membership",
  ];

  const filteredSkillsBadges =
    skillsCategory === "All"
      ? GOOGLE_SKILLS_BADGES
      : GOOGLE_SKILLS_BADGES.filter((b) => b.category === skillsCategory);

  const filteredDevBadges =
    devCategory === "All"
      ? GOOGLE_DEV_BADGES
      : GOOGLE_DEV_BADGES.filter((b) => b.category === devCategory);

  return (
    <section
      id="qualifications"
      className="border-t border-white/[0.08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
            FIG_005 // VERIFIED QUALIFICATIONS &amp; CREDENTIALS LEDGER
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Cloud Badges, Enterprise Certifications &amp; Research
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            Verified credentials across Google Cloud Skills, Google Developer Program,
            Celonis, Oracle Cloud Infrastructure, Alteryx, HackerRank, Codeforces, and
            peer-reviewed cryptographic research.
          </p>
        </motion.div>

        {/* Top 2 Bento Cards: Google Skills (43) & Google Developer Program (38) */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Google Skills Public Profile Card */}
          <SpotlightCard accent="emerald" className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 sm:flex-nowrap">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
                  <Trophy className="h-4 w-4 shrink-0" />
                  <span>GOOGLE SKILLS PUBLIC PROFILE</span>
                </div>
                <h3 className="mt-1.5 text-xl font-semibold text-zinc-50">
                  {GOOGLE_SKILLS_SUMMARY.league} · {GOOGLE_SKILLS_SUMMARY.points} Points
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-400">
                  {GOOGLE_SKILLS_SUMMARY.totalBadges} Verified Skill Badges · Member since{" "}
                  {GOOGLE_SKILLS_SUMMARY.memberSince}
                </p>
              </div>

              <a
                href={GOOGLE_SKILLS_SUMMARY.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs text-emerald-200 transition-colors hover:bg-emerald-500/20"
              >
                <span>Verify Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {skillsCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSkillsCategory(cat);
                    setSkillsExpanded(true);
                  }}
                  className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    skillsCategory === cat
                      ? "border border-emerald-500/40 bg-emerald-500/20 text-emerald-200"
                      : "border border-white/[0.08] bg-[#09090B] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Highlight preview (top 4) when collapsed, full searchable list when expanded */}
            <div className="mt-4 space-y-2">
              {(skillsExpanded
                ? filteredSkillsBadges
                : filteredSkillsBadges.slice(0, 4)
              ).map((badge) => (
                <div
                  key={`${badge.title}-${badge.earned}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#09090B]/70 px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span className="truncate text-xs font-medium text-zinc-200">
                      {badge.title}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {badge.deprecated && (
                      <span className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                        Legacy
                      </span>
                    )}
                    <span className="font-mono text-[10px] text-zinc-400">
                      {badge.earned}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <AnimatePresence>
              {skillsExpanded && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-2 font-mono text-[11px] text-zinc-500"
                >
                  Showing {filteredSkillsBadges.length} of {GOOGLE_SKILLS_SUMMARY.totalBadges}{" "}
                  Google Skills badges.
                </motion.div>
              )}
            </AnimatePresence>

            <button
              id="toggle-skills-badges"
              type="button"
              onClick={() => {
                setSkillsExpanded((prev) => !prev);
                onInteract?.();
              }}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[#09090B] py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-white"
            >
              {skillsExpanded ? (
                <>
                  <span>Collapse Badge Ledger</span>
                  <ChevronUp className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  <span>Browse All {GOOGLE_SKILLS_SUMMARY.totalBadges} Google Skills Badges</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </SpotlightCard>

          {/* Google Developer Profile Card */}
          <SpotlightCard accent="indigo" className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 sm:flex-nowrap">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-400">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>GOOGLE DEVELOPER PROGRAM</span>
                </div>
                <h3 className="mt-1.5 text-xl font-semibold text-zinc-50">
                  Premium Tier · {GOOGLE_DEV_SUMMARY.agentStatus}
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-400">
                  {GOOGLE_DEV_SUMMARY.totalBadges} Badges, Pathways &amp; Innovator Communities
                </p>
              </div>

              <a
                href={GOOGLE_DEV_SUMMARY.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-3 py-1.5 font-mono text-xs text-indigo-200 transition-colors hover:bg-indigo-500/20"
              >
                <span>Verify Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {devCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setDevCategory(cat);
                    setDevExpanded(true);
                  }}
                  className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    devCategory === cat
                      ? "border border-indigo-500/40 bg-indigo-500/20 text-indigo-200"
                      : "border border-white/[0.08] bg-[#09090B] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-2">
              {(devExpanded
                ? filteredDevBadges
                : filteredDevBadges.slice(0, 4)
              ).map((badge) => (
                <div
                  key={`${badge.title}-${badge.earned}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#09090B]/70 px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Award className="h-4 w-4 shrink-0 text-indigo-400" />
                    <span className="truncate text-xs font-medium text-zinc-200">
                      {badge.title}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-zinc-400">
                    {badge.earned}
                  </span>
                </div>
              ))}
            </div>

            {devExpanded && (
              <div className="mt-2 font-mono text-[11px] text-zinc-500">
                Showing {filteredDevBadges.length} of {GOOGLE_DEV_SUMMARY.totalBadges} Google
                Developer badges.
              </div>
            )}

            <button
              id="toggle-dev-badges"
              type="button"
              onClick={() => {
                setDevExpanded((prev) => !prev);
                onInteract?.();
              }}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[#09090B] py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-indigo-500/40 hover:text-white"
            >
              {devExpanded ? (
                <>
                  <span>Collapse Badge Ledger</span>
                  <ChevronUp className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  <span>Browse All {GOOGLE_DEV_SUMMARY.totalBadges} Google Developer Badges</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </SpotlightCard>
        </div>

        {/* Bottom Bento Row: Enterprise Certs + Codeforces & Research */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <SpotlightCard accent="emerald" className="p-6 lg:col-span-2">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              <span>ENTERPRISE CERTIFICATIONS &amp; INTERNSHIPS</span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ENTERPRISE_CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#09090B]/70 p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider ${
                          cert.accent === "emerald"
                            ? "text-emerald-400"
                            : "text-indigo-400"
                        }`}
                      >
                        {cert.category}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        {cert.periodOrStatus}
                      </span>
                    </div>
                    <h4 className="mt-1.5 text-sm font-semibold text-zinc-100">
                      {cert.title}
                    </h4>
                    <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                      {cert.issuer}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {cert.highlight}
                    </p>
                  </div>

                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-indigo-300 transition-colors hover:text-indigo-200"
                    >
                      <span>View Credential / Paper</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Codeforces & Academic Research Card */}
          <SpotlightCard accent="indigo" className="flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-400">
                <Code2 className="h-4 w-4" />
                <span>ALGORITHMS &amp; RESEARCH</span>
              </div>

              {/* Codeforces Card */}
              <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#09090B]/80 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-zinc-100">
                    Codeforces · @{PROFILE.codeforcesHandle}
                  </span>
                  <a
                    href={PROFILE.codeforces}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-indigo-300 hover:text-indigo-200"
                  >
                    <span>Profile</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {cfStats?.rating ? (
                  <div className="mt-2.5 grid grid-cols-2 gap-2 font-mono text-xs">
                    <div>
                      <span className="text-[10px] text-zinc-500">CURRENT RATING</span>
                      <div className="text-emerald-300">
                        {cfStats.rating} ({cfStats.rank ?? "rated"})
                      </div>
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-500">MAX RATING</span>
                      <div className="text-indigo-300">
                        {cfStats.maxRating ?? cfStats.rating} ({cfStats.maxRank ?? "max"})
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    Competitive programming handle{" "}
                    <span className="font-mono text-zinc-200">
                      @{PROFILE.codeforcesHandle}
                    </span>{" "}
                    — algorithmic problem solving, graph traversal, and C++/Python DSA.
                  </p>
                )}
              </div>

              {/* Research Publication Card */}
              <div className="mt-3 rounded-xl border border-white/[0.08] bg-[#09090B]/80 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Published Research (IJISIE)</span>
                </div>
                <h4 className="mt-1.5 text-sm font-semibold text-zinc-100">
                  ECC-Secured Challenge-Response Protocol for Keyless Vehicle Access
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Mitigates relay and replay attacks on automotive passive keyless entry
                  systems using Elliptic Curve Cryptography.
                </p>
                <a
                  href={PROFILE.researchPaperUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] text-emerald-300 hover:text-emerald-200"
                >
                  <span>Read IJISIE Vol. 1 Issue 1 PDF</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="mt-4 border-t border-white/[0.08] pt-3 font-mono text-[11px] text-zinc-500">
              {PROFILE.education}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

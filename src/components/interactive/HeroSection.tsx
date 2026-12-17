import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, BriefcaseBusiness, Check, Copy, Mail, MapPin } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "../layout/BrandIcons";

interface HeroSectionProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

const HERO_CONTAINER = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 24 },
  },
};

export function HeroSection({ onCopyEmail, emailCopied }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="bg-editorial-grid py-14 md:py-24 lg:py-28"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <motion.div
          variants={HERO_CONTAINER}
          initial="hidden"
          animate="show"
          className="lg:col-span-7"
        >
          <motion.div
            variants={HERO_ITEM}
            className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-600/35 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <BriefcaseBusiness className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="font-mono font-semibold">
              {PROFILE.currentRole} · {PROFILE.currentCompany} ({PROFILE.parentCompany}) · Since{" "}
              {PROFILE.roleSince}
            </span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            variants={HERO_ITEM}
            className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            variants={HERO_ITEM}
            className="mt-5 max-w-[65ch] text-base leading-[1.65] text-[var(--text-secondary)] sm:text-lg"
          >
            {PROFILE.valueStatement}
          </motion.p>

          <motion.div variants={HERO_ITEM} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              <span>Inspect Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              id="hero-copy-email"
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-emerald-500/45 hover:bg-[var(--bg-elevated)]"
            >
              {emailCopied ? (
                <Check className="h-4 w-4 text-[var(--accent-emerald)]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4 text-[var(--accent-emerald)]" aria-hidden="true" />
              )}
              <span>{emailCopied ? "Email Copied" : PROFILE.email}</span>
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email to Sarvesh Kumar Roy"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Mail</span>
            </a>
          </motion.div>

          <motion.div
            variants={HERO_ITEM}
            className="mt-8 flex flex-wrap items-center gap-6 border-t border-[var(--border-hairline)] pt-6 text-sm text-[var(--text-secondary)]"
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>github.com/roysarvesh</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[var(--text-primary)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>linkedin.com/in/sarveshkumarroy</span>
            </a>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
          </motion.div>
        </motion.div>

        {/* Minimalist Animated Geometric Signal Orbit */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="hidden lg:col-span-5 lg:flex lg:justify-end"
        >
          <div className="relative w-full max-w-[380px] rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 p-6 shadow-cardLight dark:shadow-cardDark backdrop-blur-sm">
            <svg
              viewBox="0 0 320 320"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Animated geometric representation of Agentic AI, Data Engineering, and Computer Vision"
            >
              <defs>
                <radialGradient id="orbit-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--accent-indigo)" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="var(--accent-indigo)" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="160" cy="160" r="128" fill="url(#orbit-glow)" />

              {/* Outer & Inner Orbit Rings */}
              <motion.circle
                cx="160"
                cy="160"
                r="112"
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="1.2"
                strokeDasharray="6 6"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 36, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                style={{ originX: "160px", originY: "160px" }}
              />
              <motion.circle
                cx="160"
                cy="160"
                r="72"
                fill="none"
                stroke="var(--accent-indigo)"
                strokeOpacity="0.4"
                strokeWidth="1.2"
                strokeDasharray="4 5"
                animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 24, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                style={{ originX: "160px", originY: "160px" }}
              />

              {/* Animated Harmonic Waveform */}
              <motion.path
                d="M 48 160 Q 104 98, 160 160 T 272 160"
                fill="none"
                stroke="var(--accent-emerald)"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
              />

              {/* Core Center Hub */}
              <circle
                cx="160"
                cy="160"
                r="26"
                fill="var(--bg-elevated)"
                stroke="var(--accent-indigo)"
                strokeWidth="1.8"
              />
              <text
                x="160"
                y="164"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                AI/ML
              </text>

              {/* 3 Orbital Domain Nodes */}
              <g transform="translate(160, 48)">
                <rect
                  x="-42"
                  y="-14"
                  width="84"
                  height="28"
                  rx="14"
                  fill="var(--bg-surface)"
                  stroke="var(--accent-indigo)"
                  strokeWidth="1.3"
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Agentic
                </text>
              </g>

              <g transform="translate(64, 218)">
                <rect
                  x="-38"
                  y="-14"
                  width="76"
                  height="28"
                  rx="14"
                  fill="var(--bg-surface)"
                  stroke="var(--accent-emerald)"
                  strokeWidth="1.3"
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Data
                </text>
              </g>

              <g transform="translate(256, 218)">
                <rect
                  x="-38"
                  y="-14"
                  width="76"
                  height="28"
                  rx="14"
                  fill="var(--bg-surface)"
                  stroke="var(--accent-indigo)"
                  strokeWidth="1.3"
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Vision
                </text>
              </g>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

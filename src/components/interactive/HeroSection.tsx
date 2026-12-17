import { motion } from "framer-motion";
import { ArrowDownRight, BriefcaseBusiness, Check, Copy, Mail, MapPin } from "lucide-react";
import { FALLBACK_REPOS, PROFILE } from "../../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "../layout/BrandIcons";
import { AgenticFlowVisualizer } from "./AgenticFlowVisualizer";

interface HeroSectionProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function HeroSection({ onCopyEmail, emailCopied }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-editorial-grid py-12 sm:py-16 lg:py-20"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6"
        >
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-600/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <BriefcaseBusiness className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold">
              {PROFILE.currentRole} · {PROFILE.currentCompany} ({PROFILE.parentCompany}) · Since{" "}
              {PROFILE.roleSince}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.1rem] lg:leading-[1.08]"
          >
            {PROFILE.name}
          </h1>

          <p className="mt-3 text-base font-semibold text-[var(--accent-indigo)] sm:text-lg">
            Agentic AI, Data Engineering &amp; Process Systems Engineer
          </p>

          <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Designing multi-agent GenAI architectures with{" "}
            <span className="font-medium text-[var(--text-primary)]">
              LangChain, LangGraph &amp; Model Context Protocol (MCP)
            </span>
            , enterprise{" "}
            <span className="font-medium text-[var(--text-primary)]">
              Celonis Process Mining &amp; Alteryx ETL
            </span>{" "}
            workflows, and{" "}
            <span className="font-medium text-[var(--text-primary)]">
              OpenCV &amp; Deep Learning
            </span>{" "}
            computer vision backends on{" "}
            <span className="font-medium text-[var(--text-primary)]">
              GCP, Firebase, FastAPI &amp; React
            </span>
            .
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Current Organization
              </p>
              <p className="mt-0.5 text-xs font-bold text-[var(--text-primary)]">
                ThirdEye AI (JBM Group)
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Audited GitHub Catalog
              </p>
              <p className="mt-0.5 text-xs font-bold text-[var(--text-primary)]">
                {FALLBACK_REPOS.length} Public Repositories
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Google Cloud Skills
              </p>
              <p className="mt-0.5 text-xs font-bold text-[var(--text-primary)]">
                Diamond · 43 Badges
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              <span>Inspect Verified Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              id="hero-copy-email"
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-emerald-500/45 hover:bg-[var(--bg-elevated)]"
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
              aria-label="Email Sarvesh Kumar Roy"
              title="Open default mail app"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Mail</span>
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>github.com/roysarvesh</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>in/sarveshkumarroy</span>
            </a>
            <span className="inline-flex items-center gap-1 font-mono text-[11px]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-6"
        >
          <AgenticFlowVisualizer />
        </motion.div>
      </div>
    </section>
  );
}

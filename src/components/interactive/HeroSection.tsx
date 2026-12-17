import { motion } from "framer-motion";
import { ArrowDownRight, BriefcaseBusiness, Check, Copy, Mail, MapPin } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "../layout/BrandIcons";

interface HeroSectionProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function HeroSection({ onCopyEmail, emailCopied }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="bg-editorial-grid py-14 md:py-24 lg:py-28"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl"
        >
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-600/35 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200">
            <BriefcaseBusiness className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="font-mono font-semibold">
              {PROFILE.currentRole} · {PROFILE.currentCompany} ({PROFILE.parentCompany}) · Since{" "}
              {PROFILE.roleSince}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            {PROFILE.name}
          </h1>

          <p className="mt-5 max-w-[65ch] text-base leading-[1.65] text-[var(--text-secondary)] sm:text-lg">
            {PROFILE.valueStatement}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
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
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[var(--border-hairline)] pt-6 text-sm text-[var(--text-secondary)]">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}

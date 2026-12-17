import { ArrowUpRight, Award, Check, Code2, Copy, Mail, Terminal } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

interface FooterProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function Footer({ onCopyEmail, emailCopied }: FooterProps) {
  return (
    <footer
      id="contact"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-recessed)]/55 py-14 transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-cardLight dark:shadow-cardDark sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-emerald)]">
              Connect &amp; Collaborate
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Engineering Agentic AI, Data Pipelines &amp; Vision Systems
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Currently serving as{" "}
              <strong className="font-semibold text-[var(--text-primary)]">
                {PROFILE.currentRole}
              </strong>{" "}
              at{" "}
              <strong className="font-semibold text-[var(--text-primary)]">
                {PROFILE.currentCompany} ({PROFILE.parentCompany})
              </strong>{" "}
              since {PROFILE.roleSince}. Open to technical discussions on MCP tool orchestration,
              LangGraph agents, Celonis/Alteryx analytics, and OpenCV vision platforms.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
            <button
              id="footer-copy-email"
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600/35 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs font-semibold text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-200 transition-colors hover:bg-emerald-500/20"
            >
              {emailCopied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{emailCopied ? "Copied to clipboard" : PROFILE.email}</span>
            </button>

            <a
              href={`mailto:${PROFILE.email}?subject=Engineering%20Connect%20-%20Sarvesh%20Kumar%20Roy`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-600/35 bg-indigo-500/10 px-4 py-2.5 text-xs font-semibold text-indigo-800 dark:border-indigo-400/35 dark:bg-indigo-500/15 dark:text-indigo-200 transition-colors hover:bg-indigo-500/20"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send Email</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
              <Terminal className="h-3.5 w-3.5 text-[var(--accent-indigo)]" aria-hidden="true" />
              {PROFILE.name}
            </span>
            <span>·</span>
            <span>{PROFILE.location}</span>
            <span>·</span>
            <span className="font-mono text-[11px] text-[var(--accent-emerald)]">
              ThirdEye AI (JBM Group) · Oct 2026–Present
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={PROFILE.googleSkillsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
            >
              <Award className="h-3.5 w-3.5" />
              Google Skills
            </a>
            <a
              href={PROFILE.codeforcesUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
            >
              <Code2 className="h-3.5 w-3.5" />
              Codeforces
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

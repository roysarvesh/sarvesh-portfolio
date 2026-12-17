import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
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
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-recessed)]/45 py-14 md:py-20 transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-[65ch]">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-emerald)]">
              Contact
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Direct Engineering Inquiries
            </h2>
            <p className="mt-2 text-base leading-[1.65] text-[var(--text-secondary)]">
              Reach out for collaboration on Agentic AI, data pipelines, or computer vision
              systems.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              id="footer-copy-email"
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-600/35 bg-emerald-500/10 px-4 py-3 font-mono text-xs font-semibold text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-200 transition-colors hover:bg-emerald-500/20"
            >
              {emailCopied ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{emailCopied ? "Copied!" : PROFILE.email}</span>
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-600/35 bg-indigo-500/10 px-4 py-3 text-sm font-semibold text-indigo-800 dark:border-indigo-400/35 dark:bg-indigo-500/15 dark:text-indigo-200 transition-colors hover:bg-indigo-500/20"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send Email</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-sm text-[var(--text-muted)] sm:flex-row sm:items-center">
          <span>{PROFILE.name}</span>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

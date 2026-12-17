import { useState } from "react";
import { Check, Command, Copy, Mail, Menu, Moon, Sun, Terminal, X } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import type { ThemeMode } from "../../types/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#animation-lab", label: "Workbench" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#projects", label: "Projects" },
  { href: "#credentials", label: "Credentials" },
  { href: "#repositories", label: "Repositories" },
];

export function Navbar({
  theme,
  onToggleTheme,
  onCopyEmail,
  emailCopied,
  onOpenCommandPalette,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-nav)] backdrop-blur-xl transition-colors duration-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2.5 rounded-lg py-0.5 text-sm font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-500/35 bg-indigo-500/10 font-mono text-xs font-semibold text-indigo-700 dark:border-indigo-400/35 dark:bg-indigo-500/15 dark:text-indigo-300 transition-colors group-hover:border-indigo-500/60">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-semibold text-[var(--text-primary)]">
              Sarvesh Kumar Roy
            </span>
            <span className="truncate font-mono text-[10px] font-medium text-[var(--accent-indigo)]">
              Junior AI/ML Engineer · ThirdEye AI
            </span>
          </span>
        </a>

        <nav aria-label="Primary sections" className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            id="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-pressed={theme === "dark"}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span className="hidden sm:inline font-mono text-[11px]">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                <span className="hidden sm:inline font-mono text-[11px]">Dark</span>
              </>
            )}
          </button>

          <button
            id="command-palette-trigger"
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick navigation console"
            className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-indigo-500/45 hover:text-[var(--text-primary)]"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent-indigo)]" aria-hidden="true" />
            <span>Console</span>
            <kbd className="rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-1 text-[10px] text-[var(--text-muted)]">
              /
            </kbd>
          </button>

          <button
            id="nav-copy-email"
            type="button"
            onClick={onCopyEmail}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-emerald-500/45 hover:text-[var(--text-primary)]"
            title={`Copy ${PROFILE.email}`}
          >
            {emailCopied ? (
              <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
            )}
            <span className="hidden md:inline">
              {emailCopied ? "Copied!" : "Copy Email"}
            </span>
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send direct email to Sarvesh Kumar Roy"
            title={`Email ${PROFILE.email}`}
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 lg:hidden"
        >
          <nav aria-label="Mobile sections" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--accent-indigo)]" />
              Email
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommandPalette();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/35 bg-indigo-500/10 px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--accent-indigo)]"
            >
              <Command className="h-3.5 w-3.5" />
              Console
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}

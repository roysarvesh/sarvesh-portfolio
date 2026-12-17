import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Command, Menu, Moon, Sun, Terminal, X } from "lucide-react";
import type { ThemeMode } from "../../types/portfolio";

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { href: "#stack", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ theme, onToggleTheme, onOpenCommandPalette }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-nav)] backdrop-blur-xl transition-colors duration-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2.5 rounded-lg py-0.5 text-sm font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-500/35 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/35 dark:bg-indigo-500/15 dark:text-indigo-200 transition-transform duration-200 group-hover:scale-105 group-hover:border-indigo-500/60">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="truncate font-semibold text-[var(--text-primary)]">
            Sarvesh Kumar Roy
          </span>
        </a>

        <nav aria-label="Primary sections" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            id="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-pressed={theme === "dark"}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span className="font-mono">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                <span className="font-mono">Dark</span>
              </>
            )}
          </button>

          <button
            id="command-palette-trigger"
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick navigation console"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-indigo-500/45 hover:text-[var(--text-primary)]"
          >
            <Command className="h-3.5 w-3.5 text-[var(--accent-indigo)]" aria-hidden="true" />
            <kbd className="text-[11px] text-[var(--text-muted)]">/</kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Precision Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0%" }}
        className="h-[2px] w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500"
      />

      {mobileMenuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 md:hidden"
        >
          <nav aria-label="Mobile sections" className="grid grid-cols-2 gap-2.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

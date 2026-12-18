import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import type { ThemeMode } from "../../types/portfolio";

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenContactModal: () => void;
}

const NAV_LINKS = [
  { href: "#work", label: "WORK" },
  { href: "#about", label: "ABOUT" },
  { href: "#milestones", label: "MILESTONES" },
];

function formatIndiaTime(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "IST";
  }
}

export function Navbar({ theme, onToggleTheme, onOpenContactModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indiaTime, setIndiaTime] = useState(formatIndiaTime);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on("change", (latest) => {
      setScrolled(latest > 140);
    });
    return () => unsub();
  }, [scrollY]);

  useEffect(() => {
    const timer = window.setInterval(() => setIndiaTime(formatIndiaTime()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-3 z-40 mx-auto max-w-6xl px-4 sm:px-6">
      <div className="flex items-center justify-between gap-3">
        {/* Left: Name morphing into SKR monogram on scroll */}
        <a
          href="#top"
          className="inline-flex h-10 items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-nav)] px-4 backdrop-blur-xl transition-all duration-200 hover:border-[var(--border-strong)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {scrolled ? (
              <motion.span
                key="mono"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="font-mono text-xs font-bold tracking-widest text-[var(--text-primary)]"
              >
                {PROFILE.monogram}
              </motion.span>
            ) : (
              <motion.span
                key="full"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-primary)]"
              >
                SARVESH KUMAR ROY
              </motion.span>
            )}
          </AnimatePresence>
        </a>

        {/* Center: Floating Pill Nav morphing into Partner Up CTA on scroll */}
        <div className="hidden md:flex items-center">
          <AnimatePresence mode="wait" initial={false}>
            {scrolled ? (
              <motion.button
                key="partner-pill"
                type="button"
                onClick={onOpenContactModal}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.18 }}
                className="inline-flex h-11 items-center gap-2.5 rounded-full bg-[#111217] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-white shadow-pill transition-transform hover:scale-[1.02] dark:bg-white dark:text-[#111217]"
              >
                <img
                  src={PROFILE.portraitPath}
                  alt="Sarvesh Kumar Roy"
                  className="h-7 w-7 rounded-full object-cover object-top"
                />
                <span>LET&apos;S PARTNER UP</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.button>
            ) : (
              <motion.nav
                key="nav-pill"
                aria-label="Primary navigation"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="inline-flex h-10 items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 shadow-pill backdrop-blur-xl"
              >
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={onOpenContactModal}
                  className="rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--accent-indigo)] transition-colors hover:bg-indigo-500/10"
                >
                  CONTACT
                </button>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Location/Time + Theme Toggle + Mobile Menu */}
        <div className="flex items-center gap-2">
          <div className="hidden lg:flex flex-col items-end leading-tight pr-1">
            <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--text-muted)]">
              {PROFILE.location} · {indiaTime}
            </span>
            <button
              type="button"
              onClick={onOpenContactModal}
              className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-indigo)]"
            >
              LET&apos;S TALK ↗
            </button>
          </div>

          <button
            id="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-pressed={theme === "dark"}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-nav)] px-3.5 font-mono text-[11px] font-semibold text-[var(--text-secondary)] backdrop-blur-xl transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span className="hidden sm:inline">LIGHT</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                <span className="hidden sm:inline">DARK</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-nav)] text-[var(--text-primary)] backdrop-blur-xl md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="mt-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 shadow-xl md:hidden">
          <nav className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2.5 text-center font-mono text-xs font-semibold text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContactModal();
              }}
              className="rounded-xl bg-[#111217] px-3 py-2.5 text-center font-mono text-xs font-semibold text-white dark:bg-white dark:text-[#111217]"
            >
              CONTACT
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

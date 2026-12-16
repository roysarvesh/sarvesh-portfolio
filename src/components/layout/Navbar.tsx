import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Copy, Menu, Palette, Terminal, X } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import type { FilmGrade } from "../../types/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

interface NavbarProps {
  onCopyEmail: () => void;
  filmGrade: FilmGrade;
  onCycleGrade: () => void;
  onOpenConsole: () => void;
}

const NAV_LINKS = [
  { href: "#workbench", label: "Workbench" },
  { href: "#pillars", label: "Stack" },
  { href: "#projects", label: "Blueprints" },
  { href: "#qualifications", label: "Credentials" },
  { href: "#repositories", label: "Repos" },
  { href: "#contact", label: "Contact" },
];

function formatIndiaTime(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

const GRADE_LABEL: Record<FilmGrade, string> = {
  obsidian: "01 · OBSIDIAN",
  blueprint: "02 · BLUEPRINT",
  phosphor: "03 · PHOSPHOR",
};

export function Navbar({
  onCopyEmail,
  filmGrade,
  onCycleGrade,
  onOpenConsole,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [istTime, setIstTime] = useState<string>(formatIndiaTime);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIstTime(formatIndiaTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="grade-header sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-[#121216] text-indigo-400 transition-colors group-hover:border-indigo-500/40">
              <Terminal className="h-4 w-4" />
            </span>
            <span className="font-mono text-xs tracking-wider text-zinc-200">
              {PROFILE.monogram}
            </span>
          </a>

          <span className="hidden rounded-md border border-white/[0.08] bg-[#121216] px-2 py-0.5 font-mono text-[10px] text-emerald-400 xl:inline-flex">
            IST {istTime} · IN
          </span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            id="nav-grade-toggle"
            type="button"
            onClick={onCycleGrade}
            title="Switch visual film grade (Obsidian / Blueprint / Phosphor)"
            className="hidden items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#121216] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-white md:inline-flex"
          >
            <Palette className="h-3.5 w-3.5 text-emerald-400" />
            <span>{GRADE_LABEL[filmGrade]}</span>
          </button>

          <button
            id="open-command-palette"
            type="button"
            onClick={onOpenConsole}
            className="hidden items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#121216] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-indigo-500/40 hover:text-white sm:inline-flex"
          >
            <Command className="h-3 w-3 text-indigo-400" />
            <span>Console</span>
            <kbd className="rounded bg-white/[0.08] px-1 text-[10px] text-zinc-400">
              /
            </kbd>
          </button>

          <button
            id="nav-copy-email"
            type="button"
            onClick={onCopyEmail}
            className="hidden items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#121216] px-2.5 py-1.5 font-mono text-[11px] text-zinc-200 transition-colors hover:border-indigo-500/40 hover:text-white sm:inline-flex"
          >
            <Copy className="h-3.5 w-3.5 text-indigo-400" />
            <span>Copy Email</span>
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#121216] text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-100"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#121216] text-zinc-400 transition-colors hover:border-white/20 hover:text-zinc-100"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#121216] text-zinc-300 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#09090B] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onCycleGrade();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#121216] px-2.5 py-2 font-mono text-[11px] text-emerald-300"
                >
                  <Palette className="h-3.5 w-3.5" />
                  <span>{GRADE_LABEL[filmGrade]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenConsole();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#121216] px-2.5 py-2 font-mono text-[11px] text-indigo-300"
                >
                  <Command className="h-3.5 w-3.5" />
                  <span>Console</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  onCopyEmail();
                  setMobileOpen(false);
                }}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#121216] px-3 py-2 font-mono text-xs text-zinc-200"
              >
                <Copy className="h-3.5 w-3.5 text-indigo-400" />
                <span>{PROFILE.email}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

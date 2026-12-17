import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Layers,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { FLAGSHIP_PROJECTS, PROFILE } from "../../data/portfolioData";
import type { FlagshipProject, ThemeMode } from "../../types/portfolio";

interface CommandItem {
  id: string;
  label: string;
  description: string;
  group: "Navigate" | "Architecture" | "Actions";
  onRun: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSelectProject: (project: FlagshipProject) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

function CommandPaletteDialog({
  onClose,
  theme,
  onToggleTheme,
  onSelectProject,
  onCopyEmail,
  emailCopied,
}: Omit<CommandPaletteProps, "isOpen">) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items: CommandItem[] = useMemo(() => {
    const scrollTo = (hash: string) => {
      onClose();
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    };

    return [
      {
        id: "nav-experience",
        label: "Jump to Experience (ThirdEye AI)",
        description: "Junior AI/ML Engineer at ThirdEye AI (A JBM Group Company)",
        group: "Navigate",
        onRun: () => scrollTo("#experience"),
      },
      {
        id: "nav-workbench",
        label: "Jump to Math & Signal Workbench",
        description: "Interactive Fourier, physics, harmonic spectrum & 3D graph canvas",
        group: "Navigate",
        onRun: () => scrollTo("#animation-lab"),
      },
      {
        id: "nav-capabilities",
        label: "Jump to Core Capabilities Matrix",
        description: "Agentic AI, Celonis/Alteryx, GCP/Firebase, OpenCV & ML stack",
        group: "Navigate",
        onRun: () => scrollTo("#capabilities"),
      },
      {
        id: "nav-projects",
        label: "Jump to Verified Production Repositories",
        description: "Inspect SolvoGrid, EstateMind AI, TransitSplit, MARL, SentinelIQ, FaceVerify",
        group: "Navigate",
        onRun: () => scrollTo("#projects"),
      },
      {
        id: "nav-credentials",
        label: "Jump to Cloud & Coding Credentials",
        description: "Google Skills (43 Badges), Google Dev (38), OCI 2025, Codeforces",
        group: "Navigate",
        onRun: () => scrollTo("#credentials"),
      },
      {
        id: "nav-repos",
        label: "Jump to Public GitHub Repository Explorer",
        description: "Live synced repositories with verified status badges",
        group: "Navigate",
        onRun: () => scrollTo("#repositories"),
      },
      ...FLAGSHIP_PROJECTS.map((project) => ({
        id: `project-${project.id}`,
        label: `Inspect Architecture: ${project.title}`,
        description: `${project.repoName} · ${project.highlightFact}`,
        group: "Architecture" as const,
        onRun: () => {
          onClose();
          onSelectProject(project);
        },
      })),
      {
        id: "act-theme",
        label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        description: "Toggle high-contrast Light/Dark palette (persisted locally)",
        group: "Actions",
        onRun: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "act-copy-email",
        label: emailCopied ? "Email Copied" : `Copy Email (${PROFILE.email})`,
        description: "Copies contact email to clipboard with toast confirmation",
        group: "Actions",
        onRun: () => {
          onCopyEmail();
          onClose();
        },
      },
    ];
  }, [emailCopied, onClose, onCopyEmail, onSelectProject, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const boundedIndex = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[boundedIndex]) {
        e.preventDefault();
        filtered[boundedIndex].onRun();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [boundedIndex, filtered, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Quick engineering navigation console"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm dark:bg-black/75"
      />

      <motion.div
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.16 }}
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent-indigo)]" aria-hidden="true" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to ThirdEye AI experience, verified repos, or switch theme..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation console"
            className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center font-mono text-xs text-[var(--text-muted)]">
              No matching navigation command found.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === boundedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={item.onRun}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                    active
                      ? "bg-indigo-500/10 text-[var(--text-primary)] dark:bg-indigo-500/15"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {item.id === "act-theme" ? (
                      theme === "dark" ? (
                        <Sun className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                      ) : (
                        <Moon className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                      )
                    ) : item.id === "act-copy-email" ? (
                      emailCopied ? (
                        <Check
                          className="h-4 w-4 shrink-0 text-[var(--accent-emerald)]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Copy
                          className="h-4 w-4 shrink-0 text-[var(--accent-emerald)]"
                          aria-hidden="true"
                        />
                      )
                    ) : item.group === "Architecture" ? (
                      <Layers
                        className="h-4 w-4 shrink-0 text-[var(--accent-emerald)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Terminal
                        className="h-4 w-4 shrink-0 text-[var(--accent-indigo)]"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      <p className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                </button>
              );
            })
          )}
        </div>
      </motion.div>
    </div>
  );
}

export function CommandPalette(props: CommandPaletteProps) {
  return (
    <AnimatePresence>
      {props.isOpen ? <CommandPaletteDialog {...props} /> : null}
    </AnimatePresence>
  );
}

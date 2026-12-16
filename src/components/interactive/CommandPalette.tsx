import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Copy,
  ExternalLink,
  Layers,
  Palette,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { FLAGSHIP_PROJECTS, PROFILE } from "../../data/portfolioData";
import type { ExhibitId, FilmGrade, FlagshipProject } from "../../types/portfolio";

interface CommandItem {
  id: string;
  group: "Navigate" | "Motion Exhibits" | "Film Grade" | "System Blueprints" | "Actions";
  label: string;
  hint: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  filmGrade: FilmGrade;
  onSelectGrade: (grade: FilmGrade) => void;
  onSelectExhibit: (exhibit: ExhibitId) => void;
  onSelectProject: (project: FlagshipProject) => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  open,
  onClose,
  filmGrade,
  onSelectGrade,
  onSelectExhibit,
  onSelectProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const commands = useMemo<CommandItem[]>(() => {
    const jump = (hash: string) => {
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: "smooth" });
      onClose();
    };

    const items: CommandItem[] = [
      {
        id: "nav-top",
        group: "Navigate",
        label: "Jump to Hero & Live Pipeline Visualizer",
        hint: "#top",
        action: () => jump("#top"),
      },
      {
        id: "nav-workbench",
        group: "Navigate",
        label: "Jump to Creative Motion & Simulation Workbench",
        hint: "#workbench",
        action: () => jump("#workbench"),
      },
      {
        id: "nav-pillars",
        group: "Navigate",
        label: "Jump to Technical Pillars Bento Grid",
        hint: "#pillars",
        action: () => jump("#pillars"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Jump to Interactive Architecture Case Studies",
        hint: "#projects",
        action: () => jump("#projects"),
      },
      {
        id: "nav-qualifications",
        group: "Navigate",
        label: "Jump to Verified Qualifications & 81 Cloud Badges",
        hint: "#qualifications",
        action: () => jump("#qualifications"),
      },
      {
        id: "nav-repositories",
        group: "Navigate",
        label: "Jump to Live GitHub Repository Explorer",
        hint: "#repositories",
        action: () => jump("#repositories"),
      },
      {
        id: "ex-manim",
        group: "Motion Exhibits",
        label: "Exhibit 01: Manim Fourier & Epicycle Vector Engine",
        hint: "manim",
        action: () => {
          onSelectExhibit("manim");
          jump("#workbench");
        },
      },
      {
        id: "ex-pixelfx",
        group: "Motion Exhibits",
        label: "Exhibit 02: PixelFX Bayer Dither & Ripple Pond",
        hint: "pixelfx",
        action: () => {
          onSelectExhibit("pixelfx");
          jump("#workbench");
        },
      },
      {
        id: "ex-librosa",
        group: "Motion Exhibits",
        label: "Exhibit 03: Librosa Mel-Spectral DSP Analyzer",
        hint: "librosa",
        action: () => {
          onSelectExhibit("librosa");
          jump("#workbench");
        },
      },
      {
        id: "ex-physics",
        group: "Motion Exhibits",
        label: "Exhibit 04: 3D Physics Lattice & MCP Scene Bridge",
        hint: "rapier/mcp",
        action: () => {
          onSelectExhibit("physics");
          jump("#workbench");
        },
      },
      {
        id: "grade-obsidian",
        group: "Film Grade",
        label: `Grade 01: Obsidian Dark${filmGrade === "obsidian" ? " (Active)" : ""}`,
        hint: "lemo-opuscar",
        action: () => {
          onSelectGrade("obsidian");
          onClose();
        },
      },
      {
        id: "grade-blueprint",
        group: "Film Grade",
        label: `Grade 02: Technical Blueprint${filmGrade === "blueprint" ? " (Active)" : ""}`,
        hint: "making-software",
        action: () => {
          onSelectGrade("blueprint");
          onClose();
        },
      },
      {
        id: "grade-phosphor",
        group: "Film Grade",
        label: `Grade 03: Phosphor Terminal CRT${filmGrade === "phosphor" ? " (Active)" : ""}`,
        hint: "retro-crt",
        action: () => {
          onSelectGrade("phosphor");
          onClose();
        },
      },
      {
        id: "act-email",
        group: "Actions",
        label: `Copy Email (${PROFILE.email})`,
        hint: "clipboard",
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub Profile (@roysarvesh)",
        hint: "external",
        action: () => {
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile",
        hint: "external",
        action: () => {
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    for (const proj of FLAGSHIP_PROJECTS) {
      items.push({
        id: `bp-${proj.id}`,
        group: "System Blueprints",
        label: `Inspect Blueprint: ${proj.title}`,
        hint: proj.categoryLabel,
        action: () => {
          onSelectProject(proj);
          onClose();
        },
      });
    }

    return items;
  }, [filmGrade, onClose, onCopyEmail, onSelectExhibit, onSelectGrade, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const safeIndex = Math.min(highlightedIndex, Math.max(0, filtered.length - 1));

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].action();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, safeIndex, onClose]);

  const iconForGroup = (group: CommandItem["group"]) => {
    if (group === "Navigate") return Compass;
    if (group === "Motion Exhibits") return Sparkles;
    if (group === "Film Grade") return Palette;
    if (group === "System Blueprints") return Layers;
    if (group === "Actions") return Copy;
    return ExternalLink;
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="cmd-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            key="cmd-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Command console palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="fixed inset-x-4 top-20 z-50 mx-auto max-w-2xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121216] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Terminal className="h-4 w-4 shrink-0 text-indigo-400" />
              <Search className="h-4 w-4 shrink-0 text-zinc-500" />
              <input
                id="command-palette-input"
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlightedIndex(0);
                }}
                placeholder="Type a command, exhibit, film grade, or blueprint..."
                className="w-full bg-transparent font-mono text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                id="close-command-palette"
                type="button"
                onClick={onClose}
                aria-label="Close command console"
                className="rounded-lg border border-white/[0.08] bg-[#09090B] p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-zinc-500">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = iconForGroup(item.group);
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      id={`cmd-${item.id}`}
                      type="button"
                      onMouseEnter={() => setHighlightedIndex(idx)}
                      onClick={item.action}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        active
                          ? "bg-indigo-500/15 text-white"
                          : "text-zinc-300 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-indigo-400" : "text-zinc-500"
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">
                            {item.label}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            {item.group}
                          </div>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-zinc-500">
                        <span>{item.hint}</span>
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#09090B] px-4 py-2 font-mono text-[10px] text-zinc-500">
              <span>↑↓ navigate · Enter run · Esc close</span>
              <span>Shortcuts: / or ⌘K</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

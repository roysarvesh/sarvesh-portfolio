import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Layers, Search } from "lucide-react";
import { PROJECTS } from "../../data/portfolioData";
import type { GeneratedProject, ProjectCategory } from "../../types/portfolio";
import { SpotlightCard } from "../layout/SpotlightCard";

interface ProjectsSectionProps {
  onSelectProject: (project: GeneratedProject) => void;
}

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "agentic", label: "Agentic AI" },
  { id: "data", label: "Data & ML" },
  { id: "vision", label: "Vision" },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [scope, setScope] = useState<"featured" | "all">("featured");
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [query, setQuery] = useState("");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const staggeredShowcase = useMemo(() => {
    const ids = [
      "solvogrid",
      "estatemind-ai-smart-real-estate-insight-platform",
      "transitsplit",
      "faceverify--two-stage-face-recognition-geometric-verification",
    ];
    return ids
      .map((id) => PROJECTS.find((p) => p.id === id))
      .filter((p): p is GeneratedProject => Boolean(p));
  }, []);

  const visibleList = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (scope === "featured" && !p.featured) return false;
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.repoName.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [scope, category, query]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-24"
      aria-labelledby="projects-heading"
    >
      {/* Part 1: Staggered 2-Column Case Studies */}
      <div>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          IN-DEPTH ARCHITECTURE
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {staggeredShowcase.map((project, idx) => {
            const isRightCol = idx % 2 === 1;
            const accent = project.category === "data" ? "emerald" : "indigo";
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.32, delay: idx * 0.05 }}
                className={isRightCol ? "md:mt-14" : ""}
              >
                <SpotlightCard
                  accent={accent}
                  asButton
                  onClick={() => onSelectProject(project)}
                  id={`open-project-${project.id}`}
                  className="h-full p-6 sm:p-8"
                >
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-indigo)]">
                          {project.domainTag}
                        </span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <h3 className="mt-5 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-base leading-[1.65] text-[var(--text-secondary)]">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-5">
                      {project.stack.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Part 2: "Things I've built." Editorial List */}
      <div className="mt-20 md:mt-28">
        <div className="flex flex-col items-center text-center">
          <h2
            id="projects-heading"
            className="text-4xl font-light tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl"
          >
            Things I&apos;ve <span className="font-serif italic font-normal">built.</span>
          </h2>
          <p className="mt-3 max-w-lg text-base leading-[1.65] text-[var(--text-secondary)]">
            Code-verified public repositories synced automatically from GitHub.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div
              className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
              role="group"
              aria-label="Repository list scope"
            >
              {(["featured", "all"] as const).map((mode) => {
                const active = scope === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setScope(mode)}
                    className={`relative rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                      active ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="built-scope-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[var(--bg-elevated)]"
                      />
                    ) : null}
                    <span className="relative z-10">
                      {mode === "featured" ? "Featured (6)" : `All Public (${PROJECTS.length})`}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORY_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategory(tab.id)}
                    className={`rounded-full border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                      active
                        ? "border-indigo-600/40 bg-indigo-500/10 text-indigo-800 dark:border-indigo-400/40 dark:bg-indigo-500/15 dark:text-indigo-200"
                        : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {scope === "all" ? (
            <div className="relative mt-4 w-full max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search public repositories..."
                aria-label="Search repositories"
                className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>
          ) : null}
        </div>

        <div className="mt-10 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          <AnimatePresence initial={false}>
            {visibleList.map((project) => {
              const isHovered = hoveredId === project.id;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group relative flex flex-col justify-between gap-3 py-5 transition-colors hover:bg-[var(--bg-elevated)]/45 sm:flex-row sm:items-center sm:px-4"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="flex min-w-0 items-center gap-4 text-left"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-indigo)] shadow-sm transition-transform group-hover:scale-105">
                      <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-base font-bold text-[var(--text-primary)] sm:text-lg">
                        {project.title}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-sm text-[var(--text-secondary)]">
                        {project.tagline}
                      </p>
                    </div>
                  </button>

                  <div className="flex shrink-0 items-center gap-4 pl-15 sm:pl-0">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {project.domainTag}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent-indigo)] hover:underline"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Inspect</span>
                    </button>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.repoName} on GitHub`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Subtle Floating Preview Tag on Desktop Hover */}
                  {isHovered ? (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="pointer-events-none hidden lg:flex absolute right-44 -top-4 z-20 gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 shadow-pill"
                    >
                      {project.stack.slice(0, 4).map((t) => (
                        <span key={t} className="font-mono text-[10px] font-semibold text-[var(--text-secondary)]">
                          {t}
                        </span>
                      ))}
                    </motion.div>
                  ) : null}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

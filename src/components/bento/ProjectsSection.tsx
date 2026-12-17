import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Layers, Search } from "lucide-react";
import { PROJECTS } from "../../data/portfolioData";
import type { GeneratedProject, ProjectCategory, RepoCodeStatus } from "../../types/portfolio";
import { renderWithInlineCode } from "../../utils/inlineCode";
import { SpotlightCard } from "../layout/SpotlightCard";

interface ProjectsSectionProps {
  onSelectProject: (project: GeneratedProject) => void;
}

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Domains" },
  { id: "agentic", label: "Agentic AI" },
  { id: "data", label: "Data & ML" },
  { id: "vision", label: "Computer Vision" },
];

function statusLabel(status: RepoCodeStatus): string {
  if (status === "verified") return "Verified App";
  if (status === "prototype") return "Prototype";
  if (status === "docs-only") return "Docs / BI";
  return "Scaffold";
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [scope, setScope] = useState<"featured" | "all">("featured");
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [query, setQuery] = useState("");

  const featuredCount = useMemo(
    () => PROJECTS.filter((p) => p.featured).length,
    []
  );

  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      if (scope === "featured" && !project.featured) return false;
      if (category !== "all" && project.category !== category) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.repoName.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.stack.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [scope, category, query]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-24"
      aria-labelledby="projects-heading"
    >
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[65ch]">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-emerald)]">
            Code-Verified Repositories
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            Selected Engineering Work
          </h2>
          <p className="mt-3 text-base leading-[1.65] text-[var(--text-secondary)]">
            Summaries and stacks are verified from source files and manifests inside each public
            repository. Select any card to inspect modules or open the live deployment.
          </p>
        </div>

        <div
          className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
          role="group"
          aria-label="Project scope"
        >
          {(["featured", "all"] as const).map((mode) => {
            const active = scope === mode;
            const label =
              mode === "featured"
                ? `Featured (${featuredCount})`
                : `All Public Repos (${PROJECTS.length})`;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setScope(mode)}
                className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="project-scope-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg border border-indigo-600/35 bg-indigo-500/10 dark:border-indigo-400/35 dark:bg-indigo-500/15"
                  />
                ) : null}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by domain">
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`relative rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[var(--border-strong)] text-[var(--text-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="project-category-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[var(--bg-elevated)]"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {scope === "all" ? (
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repositories..."
              aria-label="Search public repositories"
              className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>
        ) : null}
      </div>

      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, idx) => {
            const accent = project.category === "data" ? "emerald" : "indigo";
            const tags = project.stack.slice(0, 4);

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, delay: Math.min(idx, 5) * 0.03 }}
              >
                <SpotlightCard accent={accent} className="h-full p-6 sm:p-8">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--accent-indigo)]">
                          {project.domainTag}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                            project.codeStatus === "verified"
                              ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200"
                              : "border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                          }`}
                        >
                          {statusLabel(project.codeStatus)}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-bold leading-snug text-[var(--text-primary)] break-words">
                        {project.title}
                      </h3>

                      <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] break-all sm:break-words">
                        <FolderGit2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{project.repoName}</span>
                      </p>

                      <p className="mt-4 max-w-[65ch] text-base leading-[1.65] text-[var(--text-secondary)]">
                        {renderWithInlineCode(project.tagline)}
                      </p>
                    </div>

                    <div className="space-y-5">
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 text-sm font-semibold">
                        <button
                          id={`open-project-${project.id}`}
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1.5 text-[var(--accent-indigo)] hover:underline"
                        >
                          <Layers className="h-4 w-4" aria-hidden="true" />
                          <span>Inspect Modules</span>
                        </button>

                        <div className="flex items-center gap-4">
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[var(--accent-emerald)] hover:underline"
                            >
                              <span>Live</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                          ) : null}
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

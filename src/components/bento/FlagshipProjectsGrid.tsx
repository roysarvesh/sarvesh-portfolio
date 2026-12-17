import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, FileCode2, FolderGit2, Layers } from "lucide-react";
import { FLAGSHIP_PROJECTS } from "../../data/portfolioData";
import type { FlagshipProject } from "../../types/portfolio";
import { renderWithInlineCode } from "../../utils/inlineCode";
import { SpotlightCard } from "../layout/SpotlightCard";

interface FlagshipProjectsGridProps {
  onSelectProject: (project: FlagshipProject) => void;
}

export function FlagshipProjectsGrid({ onSelectProject }: FlagshipProjectsGridProps) {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      aria-labelledby="projects-heading"
    >
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-emerald)]">
            Verified Production Codebases
          </p>
          <h2
            id="projects-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            Core Engineering Repositories
          </h2>
        </div>

        <p className="max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
          Every summary and stack badge below maps strictly to verified source files and HTTP routes
          inside each public GitHub repository. Select any project to inspect its module tree.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {FLAGSHIP_PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.2, delay: idx * 0.03 }}
            className={project.colSpan}
          >
            <SpotlightCard accent={project.accent} className="h-full p-5 sm:p-6">
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        project.accent === "emerald"
                          ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200"
                          : "border-indigo-600/30 bg-indigo-500/10 text-indigo-800 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200"
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                      Verified Repo · {project.domainTag}
                    </span>

                    <span className="font-mono text-[11px] font-medium text-[var(--text-muted)]">
                      {project.highlightFact}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
                    {project.title}
                  </h3>

                  <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)] break-all sm:break-words">
                    <FolderGit2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>roysarvesh/{project.repoName}</span>
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {renderWithInlineCode(project.tagline)}
                  </p>

                  <div className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/65 p-3">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      <FileCode2 className="h-3 w-3" aria-hidden="true" />
                      Verified Key Files
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.verifiedFiles.slice(0, 5).map((file) => (
                        <code
                          key={file}
                          className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] break-all sm:break-words"
                        >
                          {file}
                        </code>
                      ))}
                      {project.verifiedFiles.length > 5 ? (
                        <span className="px-1 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                          +{project.verifiedFiles.length - 5} more
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3.5">
                    <button
                      id={`open-project-${project.id}`}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        project.accent === "emerald"
                          ? "border-emerald-600/35 bg-emerald-500/10 text-emerald-800 hover:bg-emerald-500/20 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-200"
                          : "border-indigo-600/35 bg-indigo-500/10 text-indigo-800 hover:bg-indigo-500/20 dark:border-indigo-400/35 dark:bg-indigo-500/15 dark:text-indigo-200"
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Inspect Architecture</span>
                    </button>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--accent-emerald)] hover:underline"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
                      >
                        <span>Source Repo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

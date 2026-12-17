import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  FileCode2,
  FolderGit2,
  Server,
  Terminal,
  X,
} from "lucide-react";
import type { GeneratedProject } from "../../types/portfolio";
import { renderWithInlineCode } from "../../utils/inlineCode";

interface ProjectArchitectureDrawerProps {
  project: GeneratedProject | null;
  onClose: () => void;
}

export function ProjectArchitectureDrawer({ project, onClose }: ProjectArchitectureDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm dark:bg-black/75"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-indigo)]">
                  {project.domainTag}
                </p>

                <h3
                  id="drawer-project-title"
                  className="mt-2 text-2xl font-bold text-[var(--text-primary)] break-words"
                >
                  {project.title}
                </h3>

                <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] break-all sm:break-words">
                  <FolderGit2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>roysarvesh/{project.repoName}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="shrink-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div className="max-w-[65ch] space-y-4">
                {project.problemStatement ? (
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Problem
                    </p>
                    <p className="mt-1.5 text-base leading-[1.65] text-[var(--text-secondary)]">
                      {project.problemStatement}
                    </p>
                  </div>
                ) : null}

                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-emerald)]">
                    Code-Verified Implementation
                  </p>
                  <p className="mt-1.5 text-base leading-[1.65] text-[var(--text-secondary)]">
                    {renderWithInlineCode(project.solutionSummary || project.tagline)}
                  </p>
                </div>
              </div>

              {project.asciiDiagram ? (
                <div>
                  <p className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    <Terminal className="h-3.5 w-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
                    System Flow
                  </p>
                  <pre className="mt-2.5 overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                    <code>{project.asciiDiagram}</code>
                  </pre>
                </div>
              ) : null}

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {project.verifiedFiles.length > 0 ? (
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/55 p-5">
                    <p className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified Files
                    </p>
                    <ul className="mt-3 space-y-1.5 font-mono text-xs text-[var(--text-secondary)]">
                      {project.verifiedFiles.map((file) => (
                        <li key={file} className="break-all sm:break-words">
                          · {file}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {project.verifiedEndpoints && project.verifiedEndpoints.length > 0 ? (
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/55 p-5">
                    <p className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      <Server className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified Endpoints
                    </p>
                    <ul className="mt-3 space-y-1.5 font-mono text-xs text-[var(--accent-indigo)]">
                      {project.verifiedEndpoints.map((ep) => (
                        <li key={ep} className="break-all sm:break-words">
                          · {ep}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-6">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                Close
              </button>

              <div className="flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-600/35 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-200 hover:bg-emerald-500/20"
                  >
                    <span>Live App</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

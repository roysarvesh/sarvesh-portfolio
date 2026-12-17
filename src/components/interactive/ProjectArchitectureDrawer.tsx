import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  FileCode2,
  FolderGit2,
  Layers,
  Server,
  Terminal,
  X,
} from "lucide-react";
import type { FlagshipProject } from "../../types/portfolio";
import { renderWithInlineCode } from "../../utils/inlineCode";

interface ProjectArchitectureDrawerProps {
  project: FlagshipProject | null;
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
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-600/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-800 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200">
                  <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Architecture Inspection · {project.domainTag}</span>
                </div>

                <h3
                  id="drawer-project-title"
                  className="mt-2.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl break-words"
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
                aria-label="Close architecture drawer"
                className="shrink-0 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-2 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/65 p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Problem Context
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/65 p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Verified Stack Summary
                  </p>
                  <p className="mt-1.5 font-mono text-xs font-semibold text-[var(--accent-indigo)]">
                    {project.highlightFact}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/55 p-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-emerald)]">
                  Code-Verified Implementation
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {renderWithInlineCode(project.solutionSummary)}
                </p>
              </div>

              <div>
                <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--accent-indigo)]" aria-hidden="true" />
                  Verified Component Layers
                </p>
                <div className="mt-3 space-y-2.5">
                  {project.architectureBlocks.map((block) => (
                    <div
                      key={block.layer}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-indigo)]">
                          {block.layer}
                        </span>
                        <span className="text-xs font-bold text-[var(--text-primary)]">
                          {block.title}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {renderWithInlineCode(block.detail)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <Terminal className="h-3.5 w-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
                  Repository Execution Flow
                </p>
                <pre className="mt-2 overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)] p-4 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
                  <code>{project.asciiDiagram}</code>
                </pre>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/55 p-4">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Verified Source Modules
                  </p>
                  <ul className="mt-2.5 space-y-1 font-mono text-[11px] text-[var(--text-secondary)]">
                    {project.verifiedFiles.map((file) => (
                      <li key={file} className="break-all sm:break-words">
                        · {file}
                      </li>
                    ))}
                  </ul>
                </div>

                {project.verifiedEndpoints && project.verifiedEndpoints.length > 0 ? (
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/55 p-4">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      <Server className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified HTTP Endpoints
                    </p>
                    <ul className="mt-2.5 space-y-1 font-mono text-[11px] text-[var(--accent-indigo)]">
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

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                Close Inspector
              </button>

              <div className="flex flex-wrap gap-2.5">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-600/35 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-200 hover:bg-emerald-500/20"
                  >
                    <span>Open Live App</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                >
                  <span>View Repository on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

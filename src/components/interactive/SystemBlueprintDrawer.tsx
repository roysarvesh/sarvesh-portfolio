import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  FileCode2,
  Layers,
  TerminalSquare,
  X,
} from "lucide-react";
import type { FlagshipProject } from "../../types/portfolio";
import { renderInlineCode } from "../../utils/inlineCode";
import { GitHubIcon } from "../layout/BrandIcons";

interface SystemBlueprintDrawerProps {
  project: FlagshipProject | null;
  onClose: () => void;
}

export function SystemBlueprintDrawer({
  project,
  onClose,
}: SystemBlueprintDrawerProps) {
  const [viewState, setViewState] = useState<{
    projectId: string | null;
    mode: "graph" | "ascii";
  }>({ projectId: null, mode: "graph" });

  const viewMode =
    project && viewState.projectId === project.id ? viewState.mode : "graph";

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  const nodeMap = project
    ? new Map(project.blueprintNodes.map((n) => [n.id, n]))
    : new Map();

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            key="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} system blueprint`}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-2xl flex-col border-l border-white/[0.1] bg-[#0D0D11] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                  <span
                    className={
                      project.accent === "emerald"
                        ? "text-emerald-400"
                        : "text-indigo-400"
                    }
                  >
                    SYSTEM BLUEPRINT // {project.categoryLabel}
                  </span>
                </div>
                <h2 className="mt-1.5 text-xl font-semibold text-zinc-50">
                  {project.title}
                </h2>
                <p className="mt-0.5 text-sm text-zinc-400">{project.subtitle}</p>
              </div>

              <button
                id="close-blueprint-drawer"
                type="button"
                onClick={onClose}
                aria-label="Close system blueprint drawer"
                className="rounded-lg border border-white/[0.1] bg-[#121216] p-2 text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              {/* Metrics Row */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/[0.08] bg-[#121216] px-3 py-2.5"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {m.label}
                    </div>
                    <div className="mt-1 font-mono text-xs font-semibold text-zinc-100">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Problem Statement */}
              <div className="rounded-xl border border-white/[0.08] bg-[#121216] p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Problem Statement
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                  {renderInlineCode(project.problemStatement)}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {renderInlineCode(project.summary)}
                </p>
              </div>

              {/* Architecture Diagram Tabs */}
              <div className="rounded-xl border border-white/[0.08] bg-[#121216] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                  <div className="flex items-center gap-2 font-mono text-xs text-zinc-200">
                    <Layers className="h-4 w-4 text-indigo-400" />
                    <span>Architecture Diagram</span>
                  </div>

                  <div className="flex gap-1 rounded-lg border border-white/[0.08] bg-[#09090B] p-1">
                    <button
                      id="drawer-tab-graph"
                      type="button"
                      onClick={() =>
                        setViewState({ projectId: project.id, mode: "graph" })
                      }
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        viewMode === "graph"
                          ? "bg-indigo-500/20 text-indigo-200"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      <FileCode2 className="h-3.5 w-3.5" />
                      <span>Blueprint Graph</span>
                    </button>
                    <button
                      id="drawer-tab-ascii"
                      type="button"
                      onClick={() =>
                        setViewState({ projectId: project.id, mode: "ascii" })
                      }
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        viewMode === "ascii"
                          ? "bg-emerald-500/20 text-emerald-200"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      <TerminalSquare className="h-3.5 w-3.5" />
                      <span>ASCII Spec</span>
                    </button>
                  </div>
                </div>

                {viewMode === "graph" ? (
                  <div className="mt-3 overflow-hidden rounded-lg border border-white/[0.06] bg-[#09090B] p-2">
                    <svg
                      viewBox="0 0 640 240"
                      className="h-auto w-full select-none"
                      role="img"
                      aria-label={`${project.title} node diagram`}
                    >
                      {project.blueprintEdges.map((edge, idx) => {
                        const fromNode = nodeMap.get(edge.from);
                        const toNode = nodeMap.get(edge.to);
                        if (!fromNode || !toNode) return null;

                        const sx = fromNode.x + 56;
                        const sy = fromNode.y;
                        const ex = toNode.x - 56;
                        const ey = toNode.y;
                        const mx = (sx + ex) / 2;
                        const d = `M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ey}, ${ex} ${ey}`;
                        const stroke =
                          project.accent === "emerald" ? "#10B981" : "#6366F1";
                        const labelX = (sx + ex) / 2;
                        const labelY = (sy + ey) / 2 - 9;

                        return (
                          <g key={`${project.id}-edge-${idx}`}>
                            <path
                              d={d}
                              fill="none"
                              stroke={stroke}
                              strokeOpacity={0.45}
                              strokeWidth={1.6}
                            />
                            <rect
                              x={labelX - 24}
                              y={labelY - 8}
                              width={48}
                              height={12}
                              rx={4}
                              fill="#09090B"
                              fillOpacity={0.92}
                            />
                            <text
                              x={labelX}
                              y={labelY}
                              textAnchor="middle"
                              className="fill-zinc-400 font-mono text-[8.5px]"
                            >
                              {edge.label}
                            </text>
                            <circle r="3" fill={stroke}>
                              <animateMotion
                                dur={`${2.1 + idx * 0.25}s`}
                                repeatCount="indefinite"
                                path={d}
                              />
                            </circle>
                          </g>
                        );
                      })}

                      {project.blueprintNodes.map((node) => {
                        const stroke =
                          node.accent === "emerald" ? "#10B981" : "#6366F1";
                        return (
                          <g key={node.id}>
                            <rect
                              x={node.x - 56}
                              y={node.y - 25}
                              width={112}
                              height={50}
                              rx={10}
                              fill="#121216"
                              stroke={stroke}
                              strokeOpacity={0.65}
                              strokeWidth={1.2}
                            />
                            <text
                              x={node.x}
                              y={node.y - 5}
                              textAnchor="middle"
                              className="fill-zinc-400 font-mono text-[8.5px]"
                            >
                              {node.layer}
                            </text>
                            <text
                              x={node.x}
                              y={node.y + 11}
                              textAnchor="middle"
                              className="fill-zinc-100 font-sans text-[10.5px] font-semibold"
                            >
                              {node.label}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                ) : (
                  <pre className="mt-3 overflow-x-auto rounded-lg border border-white/[0.06] bg-[#09090B] p-4 font-mono text-[11px] leading-relaxed text-emerald-300">
                    {project.asciiArchitecture}
                  </pre>
                )}
              </div>

              {/* Architectural Decisions */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Key Architectural Decisions
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.architecturalDecisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-[#121216] p-3 text-sm leading-relaxed text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{renderInlineCode(decision)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Tech Stack
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-[#121216] px-2.5 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#09090B] px-6 py-4">
              <span className="font-mono text-xs text-zinc-500">
                repo: roysarvesh/{project.repoName}
              </span>
              <div className="flex items-center gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/25"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Live App</span>
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-400"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>View Source on GitHub</span>
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

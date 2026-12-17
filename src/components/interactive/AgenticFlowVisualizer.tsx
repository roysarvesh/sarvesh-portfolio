import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, ArrowRight, Cpu, Database, Eye, Terminal } from "lucide-react";
import { PIPELINE_MODES } from "../../data/portfolioData";
import type { PipelineModeKey } from "../../types/portfolio";

const MODE_KEYS: PipelineModeKey[] = ["solvogrid", "process", "vision"];

export function AgenticFlowVisualizer() {
  const [activeKey, setActiveKey] = useState<PipelineModeKey>("solvogrid");
  const [tick, setTick] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const mode = PIPELINE_MODES[activeKey];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setTick((prev) => (prev + 1) % mode.logs.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [activeKey, mode.logs.length, prefersReducedMotion]);

  const nodeMap = useMemo(() => {
    return Object.fromEntries(mode.nodes.map((node) => [node.id, node]));
  }, [mode.nodes]);

  const isEmerald = mode.accent === "emerald";
  const accentStroke = isEmerald ? "var(--accent-emerald)" : "var(--accent-indigo)";

  const getModeIcon = (key: PipelineModeKey) => {
    if (key === "solvogrid") return <Cpu className="h-3.5 w-3.5" aria-hidden="true" />;
    if (key === "process") return <Database className="h-3.5 w-3.5" aria-hidden="true" />;
    return <Eye className="h-3.5 w-3.5" aria-hidden="true" />;
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 shadow-cardLight dark:shadow-cardDark sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3.5">
        <div className="flex items-center gap-2">
          <Activity
            className={`h-4 w-4 ${
              isEmerald ? "text-[var(--accent-emerald)]" : "text-[var(--accent-indigo)]"
            }`}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-primary)]">
            Interactive Architecture Flow
          </span>
        </div>

        <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]">
          {mode.repoRef}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Architecture pipeline view"
        className="mt-3.5 grid grid-cols-1 gap-1.5 sm:grid-cols-3"
      >
        {MODE_KEYS.map((key) => {
          const item = PIPELINE_MODES[key];
          const active = key === activeKey;
          return (
            <button
              key={key}
              id={`pipeline-mode-${key}`}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => {
                setActiveKey(key);
                setTick(0);
              }}
              className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                active
                  ? item.accent === "emerald"
                    ? "border-emerald-600/40 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-200"
                    : "border-indigo-600/40 bg-indigo-500/10 text-indigo-800 dark:border-indigo-400/40 dark:bg-indigo-500/15 dark:text-indigo-200"
                  : "border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {getModeIcon(key)}
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
        {mode.description}
      </p>

      <div className="mt-3.5 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)]/55 p-2 sm:p-3">
        <svg
          viewBox="0 0 540 240"
          className="h-auto w-full select-none"
          role="img"
          aria-label={`${mode.title} system topology diagram`}
        >
          {mode.edges.map((edge, idx) => {
            const fromNode = nodeMap[edge.from];
            const toNode = nodeMap[edge.to];
            if (!fromNode || !toNode) return null;
            const x1 = fromNode.x + 42;
            const y1 = fromNode.y;
            const x2 = toNode.x - 42;
            const y2 = toNode.y;
            const midX = (x1 + x2) / 2;
            const d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  d={d}
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {!prefersReducedMotion ? (
                  <motion.circle
                    r="3.2"
                    fill={accentStroke}
                    initial={{ offsetDistance: "0%" }}
                    animate={{
                      cx: [x1, midX, x2],
                      cy: [y1, (y1 + y2) / 2, y2],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: idx * 0.25,
                      ease: "easeInOut",
                    }}
                  />
                ) : null}
              </g>
            );
          })}

          {mode.nodes.map((node) => {
            const isTarget = node.kind === "output";
            return (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                <rect
                  x="-54"
                  y="-24"
                  width="108"
                  height="48"
                  rx="10"
                  fill="var(--bg-surface)"
                  stroke={isTarget ? accentStroke : "var(--border-strong)"}
                  strokeWidth={isTarget ? "1.6" : "1.1"}
                />
                <text
                  x="0"
                  y="-4"
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x="0"
                  y="11"
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {mode.facts.map((fact) => (
          <div
            key={fact.label}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/70 px-3 py-2"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {fact.label}
            </p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
              {fact.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recessed)]/70 px-3 py-2.5">
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)]">
            <Terminal className="h-3 w-3 text-[var(--accent-emerald)]" aria-hidden="true" />
            Verified Execution Trace
          </span>
          <span>
            Stage {(tick % mode.logs.length) + 1}/{mode.logs.length}
          </span>
        </div>
        <p className="mt-1 flex items-start gap-1.5 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
          <ArrowRight
            className="mt-0.5 h-3 w-3 shrink-0 text-[var(--accent-indigo)]"
            aria-hidden="true"
          />
          <span className="break-words">{mode.logs[tick % mode.logs.length]}</span>
        </p>
      </div>
    </div>
  );
}

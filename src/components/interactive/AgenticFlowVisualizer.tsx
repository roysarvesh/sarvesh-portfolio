import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Cpu, GitBranch, Layers } from "lucide-react";
import { PIPELINE_MODES } from "../../data/portfolioData";
import type { PipelineModeId, PipelineNode } from "../../types/portfolio";
import { SpotlightCard } from "../layout/SpotlightCard";

function buildCubicPath(from: PipelineNode, to: PipelineNode): string {
  const startX = from.x + 56;
  const startY = from.y;
  const endX = to.x - 56;
  const endY = to.y;
  const midX = (startX + endX) / 2;
  return `M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`;
}

interface AgenticFlowVisualizerProps {
  onInteract?: () => void;
}

export function AgenticFlowVisualizer({ onInteract }: AgenticFlowVisualizerProps) {
  const [modeId, setModeId] = useState<PipelineModeId>("mcp");
  const mode = PIPELINE_MODES.find((m) => m.id === modeId) ?? PIPELINE_MODES[0];

  const [selectedNodeId, setSelectedNodeId] = useState<string>(mode.nodes[0].id);
  const [packetTick, setPacketTick] = useState<number>(1042);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPacketTick((prev) => prev + 1);
    }, 1800);
    return () => window.clearInterval(timer);
  }, []);

  const selectedNode =
    mode.nodes.find((n) => n.id === selectedNodeId) ?? mode.nodes[0];

  const nodeMap = new Map(mode.nodes.map((n) => [n.id, n]));
  const accentHex = mode.accent === "emerald" ? "#10B981" : "#6366F1";

  return (
    <SpotlightCard accent={mode.accent} className="p-4 sm:p-5">
      {/* Mode Switcher Tabs */}
      <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-center gap-2 whitespace-nowrap font-mono text-[11px] uppercase tracking-wider text-zinc-400">
          <Activity
            className="h-3.5 w-3.5 shrink-0"
            style={{ color: accentHex }}
          />
          <span>LIVE TELEMETRY // PKT #{packetTick}</span>
        </div>

        <div
          role="tablist"
          aria-label="Pipeline visualizer modes"
          className="flex flex-wrap gap-1 rounded-xl border border-white/[0.08] bg-[#09090B] p-1 sm:flex-nowrap"
        >
          {PIPELINE_MODES.map((m) => {
            const isActive = m.id === mode.id;
            return (
              <button
                key={m.id}
                id={m.tabId}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setModeId(m.id);
                  setSelectedNodeId(m.nodes[0].id);
                  onInteract?.();
                }}
                className={`relative whitespace-nowrap rounded-lg px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="pipelineModePill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className={`absolute inset-0 rounded-lg border ${
                      m.accent === "emerald"
                        ? "border-emerald-500/40 bg-emerald-500/15"
                        : "border-indigo-500/40 bg-indigo-500/15"
                    }`}
                  />
                )}
                <span className="relative z-10">{m.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode Subtitle & Telemetry Metrics */}
      <div className="mt-3.5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h3 className="text-sm font-semibold text-zinc-100">{mode.title}</h3>
          <p className="mt-0.5 text-xs text-zinc-400">{mode.subtitle}</p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { label: "P95 LATENCY", value: mode.telemetry.p95Latency },
          { label: "THROUGHPUT", value: mode.telemetry.throughput },
          { label: "QUALITY", value: mode.telemetry.reliability },
          { label: "PROTOCOL", value: mode.telemetry.protocol },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg border border-white/[0.06] bg-[#09090B]/70 px-2.5 py-2"
          >
            <div className="font-mono text-[10px] tracking-wider text-zinc-500">
              {metric.label}
            </div>
            <div className="mt-0.5 font-mono text-xs font-medium text-zinc-100">
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive SVG DAG Canvas */}
      <div className="mt-3.5 overflow-hidden rounded-xl border border-white/[0.07] bg-[#09090B] p-2">
        <svg
          viewBox="0 0 640 310"
          className="h-auto w-full select-none"
          role="img"
          aria-label={`${mode.title} interactive node graph`}
        >
          <defs>
            <filter id="packetGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle layer guide rails */}
          <line x1="15" y1="155" x2="625" y2="155" stroke="rgba(255,255,255,0.03)" strokeDasharray="4 4" />

          {/* Edges + Animated Data Packets */}
          {mode.edges.map((edge) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;

            const pathD = buildCubicPath(fromNode, toNode);
            const strokeColor =
              edge.accent === "emerald" ? "#10B981" : "#6366F1";
            const isConnectedToSelected =
              edge.from === selectedNode.id || edge.to === selectedNode.id;
            const midLabelX = (fromNode.x + toNode.x) / 2;
            const midLabelY = (fromNode.y + toNode.y) / 2 - 10;

            return (
              <g key={`${mode.id}-${edge.id}`}>
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke={strokeColor}
                  strokeOpacity={isConnectedToSelected ? 0.65 : 0.28}
                  strokeWidth={isConnectedToSelected ? 2 : 1.4}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                />

                <rect
                  x={midLabelX - 24}
                  y={midLabelY - 9}
                  width={48}
                  height={13}
                  rx={4}
                  fill="#09090B"
                  fillOpacity={0.9}
                />

                <text
                  x={midLabelX}
                  y={midLabelY}
                  textAnchor="middle"
                  className="fill-zinc-400 font-mono text-[8.5px]"
                >
                  {edge.label}
                </text>

                <circle
                  r="3.5"
                  fill={strokeColor}
                  filter="url(#packetGlow)"
                >
                  <animateMotion
                    dur={`${edge.packetDurationSec}s`}
                    repeatCount="indefinite"
                    path={pathD}
                  />
                </circle>
              </g>
            );
          })}

          {/* Interactive Nodes */}
          {mode.nodes.map((node) => {
            const isSelected = node.id === selectedNode.id;
            const nodeAccent =
              node.accent === "emerald" ? "#10B981" : "#6366F1";

            return (
              <g
                key={`${mode.id}-${node.id}`}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label} node`}
                onClick={() => setSelectedNodeId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedNodeId(node.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={node.x - 56}
                  y={node.y - 28}
                  width={112}
                  height={56}
                  rx={12}
                  fill={isSelected ? "#181820" : "#121216"}
                  stroke={isSelected ? nodeAccent : "rgba(255,255,255,0.12)"}
                  strokeWidth={isSelected ? 1.8 : 1}
                />
                <circle
                  cx={node.x - 42}
                  cy={node.y - 12}
                  r={3.2}
                  fill={nodeAccent}
                />
                <text
                  x={node.x - 33}
                  y={node.y - 8}
                  className="fill-zinc-400 font-mono text-[9px]"
                >
                  {node.latencyMs}ms
                </text>
                <text
                  x={node.x}
                  y={node.y + 6}
                  textAnchor="middle"
                  className="fill-zinc-100 font-sans text-[11px] font-semibold"
                >
                  {node.label}
                </text>
                <text
                  x={node.x}
                  y={node.y + 20}
                  textAnchor="middle"
                  className="fill-zinc-400 font-mono text-[8.5px]"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Node Telemetry Inspector */}
      <div className="mt-3 rounded-xl border border-white/[0.08] bg-[#09090B]/90 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-2">
          <div className="flex items-center gap-2">
            <Cpu
              className="h-3.5 w-3.5"
              style={{
                color: selectedNode.accent === "emerald" ? "#10B981" : "#6366F1",
              }}
            />
            <span className="font-mono text-xs font-semibold text-zinc-100">
              {selectedNode.label}
            </span>
            <span className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
              {selectedNode.protocol}
            </span>
          </div>
          <span className="font-mono text-[10px] text-zinc-400">
            Click any graph node to inspect transformation
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1 font-mono text-[10px] text-zinc-500">
              <Layers className="h-3 w-3" /> INPUT
            </div>
            <p className="text-xs leading-snug text-zinc-300">
              {selectedNode.inputSpec}
            </p>
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-1 font-mono text-[10px] text-indigo-400">
              <Cpu className="h-3 w-3" /> TRANSFORM
            </div>
            <p className="text-xs leading-snug text-zinc-300">
              {selectedNode.transformation}
            </p>
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-1 font-mono text-[10px] text-emerald-400">
              <GitBranch className="h-3 w-3" /> OUTPUT
            </div>
            <p className="text-xs leading-snug text-zinc-300">
              {selectedNode.outputSpec}
            </p>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

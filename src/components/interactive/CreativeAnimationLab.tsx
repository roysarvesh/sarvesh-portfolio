import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  AudioWaveform,
  Box,
  Cpu,
  Pause,
  Play,
  RotateCcw,
  Sigma,
  Sparkles,
} from "lucide-react";
import type { ThemeMode } from "../../types/portfolio";
import { SpotlightCard } from "../layout/SpotlightCard";

type LabMode = "fourier" | "physics" | "audio" | "graph3d";

interface PhysicsBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

interface CreativeAnimationLabProps {
  theme: ThemeMode;
}

const LAB_MODES: {
  id: LabMode;
  label: string;
  subtitle: string;
  icon: typeof Sigma;
}[] = [
  {
    id: "fourier",
    label: "Fourier Epicycles",
    subtitle: "Rotating complex vectors",
    icon: Sigma,
  },
  {
    id: "physics",
    label: "Rigid-Body Arena",
    subtitle: "Elastic impulse collisions",
    icon: Box,
  },
  {
    id: "audio",
    label: "Mel-Spectrum Field",
    subtitle: "Harmonic DFT synthesis",
    icon: AudioWaveform,
  },
  {
    id: "graph3d",
    label: "3D Agent Graph",
    subtitle: "Rotated MCP node mesh",
    icon: Cpu,
  },
];

function getCanvasPalette(theme: ThemeMode) {
  if (theme === "light") {
    return {
      bg: "#f1f5f9",
      dot: "rgba(15, 23, 42, 0.14)",
      gridLine: "rgba(15, 23, 42, 0.08)",
      indigo: "#4338ca",
      indigoSoft: "rgba(67, 56, 202, 0.25)",
      emerald: "#047857",
      emeraldSoft: "rgba(4, 120, 87, 0.24)",
      slate: "#0f172a",
      muted: "#475569",
    };
  }
  return {
    bg: "#0b0b10",
    dot: "rgba(255, 255, 255, 0.10)",
    gridLine: "rgba(255, 255, 255, 0.08)",
    indigo: "#818cf8",
    indigoSoft: "rgba(129, 140, 248, 0.28)",
    emerald: "#34d399",
    emeraldSoft: "rgba(52, 211, 153, 0.26)",
    slate: "#f4f4f5",
    muted: "#a1a1aa",
  };
}

export function CreativeAnimationLab({ theme }: CreativeAnimationLabProps) {
  const [activeMode, setActiveMode] = useState<LabMode>("fourier");
  const [isPaused, setIsPaused] = useState(false);
  const [harmonics, setHarmonics] = useState(6);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [resetNonce, setResetNonce] = useState(0);

  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = getCanvasPalette(theme);
    const baseWidth = 760;
    const baseHeight = 340;
    let cssWidth = baseWidth;
    let cssHeight = baseHeight;

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        cssWidth = rect.width;
        cssHeight = rect.height;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncCanvasSize();
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncCanvasSize) : null;
    observer?.observe(canvas);

    const width = baseWidth;
    const height = baseHeight;

    const trail: { x: number; y: number }[] = [];
    const bodies: PhysicsBody[] = [
      { x: 180, y: 120, vx: 2.3, vy: 1.7, r: 24, color: palette.indigo },
      { x: 340, y: 200, vx: -1.9, vy: 2.2, r: 30, color: palette.emerald },
      { x: 520, y: 110, vx: -2.1, vy: -1.6, r: 21, color: palette.indigo },
      { x: 430, y: 240, vx: 1.8, vy: -2.1, r: 18, color: palette.emerald },
    ];

    let rafId = 0;
    let time = 0.85;

    const drawGrid = () => {
      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, cssWidth, cssHeight);
      ctx.fillStyle = palette.dot;
      for (let gx = 20; gx < cssWidth; gx += 28) {
        for (let gy = 20; gy < cssHeight; gy += 28) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }
    };

    const renderFrame = (advance: boolean) => {
      drawGrid();
      const uniformScale = Math.min(cssWidth / baseWidth, cssHeight / baseHeight);
      ctx.save();
      ctx.translate(
        (cssWidth - baseWidth * uniformScale) / 2,
        (cssHeight - baseHeight * uniformScale) / 2
      );
      ctx.scale(uniformScale, uniformScale);

      if (advance) {
        time += 0.025 * speedMultiplier;
      }

      if (activeMode === "fourier") {
        let cx = 210;
        let cy = height / 2;

        for (let i = 0; i < harmonics; i++) {
          const n = i * 2 + 1;
          const radius = (68 * 4) / (n * Math.PI);
          const angle = n * time;
          const prevX = cx;
          const prevY = cy;
          cx += radius * Math.cos(angle);
          cy += radius * Math.sin(angle);

          ctx.strokeStyle = palette.gridLine;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(prevX, prevY, radius, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = i % 2 === 0 ? palette.indigo : palette.emerald;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(cx, cy);
          ctx.stroke();
        }

        if (advance || trail.length === 0) {
          trail.unshift({ x: 390, y: cy });
          if (trail.length > 260) trail.pop();
        }

        ctx.strokeStyle = palette.emeraldSoft;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(390, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = palette.indigo;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        trail.forEach((pt, idx) => {
          const px = 390 + idx * 1.25;
          if (idx === 0) ctx.moveTo(px, pt.y);
          else ctx.lineTo(px, pt.y);
        });
        ctx.stroke();

        ctx.fillStyle = palette.emerald;
        ctx.beginPath();
        ctx.arc(390, cy, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (activeMode === "physics") {
        if (advance) {
          for (const b of bodies) {
            b.x += b.vx * speedMultiplier;
            b.y += b.vy * speedMultiplier;
            if (b.x - b.r < 12) {
              b.x = 12 + b.r;
              b.vx *= -1;
            }
            if (b.x + b.r > width - 12) {
              b.x = width - 12 - b.r;
              b.vx *= -1;
            }
            if (b.y - b.r < 12) {
              b.y = 12 + b.r;
              b.vy *= -1;
            }
            if (b.y + b.r > height - 12) {
              b.y = height - 12 - b.r;
              b.vy *= -1;
            }
          }

          for (let i = 0; i < bodies.length; i++) {
            for (let j = i + 1; j < bodies.length; j++) {
              const a = bodies[i];
              const b = bodies[j];
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const dist = Math.hypot(dx, dy);
              const minDist = a.r + b.r;
              if (dist > 0 && dist < minDist) {
                const nx = dx / dist;
                const ny = dy / dist;
                const overlap = (minDist - dist) / 2;
                a.x -= nx * overlap;
                a.y -= ny * overlap;
                b.x += nx * overlap;
                b.y += ny * overlap;
                const dvx = a.vx - b.vx;
                const dvy = a.vy - b.vy;
                const dot = dvx * nx + dvy * ny;
                if (dot > 0) {
                  a.vx -= dot * nx;
                  a.vy -= dot * ny;
                  b.vx += dot * nx;
                  b.vy += dot * ny;
                }
              }
            }
          }
        }

        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            ctx.strokeStyle = palette.gridLine;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(bodies[i].x, bodies[i].y);
            ctx.lineTo(bodies[j].x, bodies[j].y);
            ctx.stroke();
          }
        }

        for (const b of bodies) {
          ctx.fillStyle = b.color;
          ctx.globalAlpha = 0.2;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r + 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = 1;
          ctx.strokeStyle = b.color;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (activeMode === "audio") {
        const bars = 42;
        const barWidth = (width - 96) / bars;
        for (let i = 0; i < bars; i++) {
          const norm = i / bars;
          const amp =
            Math.abs(Math.sin(time * 2.2 + i * 0.34)) * 0.65 +
            Math.abs(Math.cos(time * 1.4 - i * 0.18)) * 0.35;
          const barH = 26 + amp * (150 - Math.abs(norm - 0.5) * 90);
          const x = 48 + i * barWidth;
          const y = height - 48 - barH;

          ctx.fillStyle = i % 3 === 0 ? palette.emerald : palette.indigo;
          ctx.beginPath();
          ctx.roundRect(x + 2, y, Math.max(barWidth - 5, 4), barH, 4);
          ctx.fill();
        }
      } else {
        const nodes = [
          { x: -120, y: -60, z: 70, label: "MCP Client" },
          { x: 110, y: -65, z: -50, label: "ChromaDB" },
          { x: -105, y: 75, z: -60, label: "Ollama LLM" },
          { x: 120, y: 70, z: 65, label: "FastAPI" },
          { x: 0, y: 0, z: 0, label: "Agent Router" },
        ];
        const rotY = time * 0.7;
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);

        const projected = nodes.map((n) => {
          const rx = n.x * cosY - n.z * sinY;
          const rz = n.x * sinY + n.z * cosY;
          const scale = 320 / (320 + rz);
          return {
            px: width / 2 + rx * scale,
            py: height / 2 + n.y * scale,
            label: n.label,
            scale,
          };
        });

        ctx.strokeStyle = palette.indigoSoft;
        ctx.lineWidth = 1.6;
        for (let i = 0; i < projected.length - 1; i++) {
          ctx.beginPath();
          ctx.moveTo(projected[4].px, projected[4].py);
          ctx.lineTo(projected[i].px, projected[i].py);
          ctx.stroke();
        }

        projected.forEach((p, idx) => {
          ctx.fillStyle = idx === 4 ? palette.emerald : palette.indigo;
          ctx.beginPath();
          ctx.arc(p.px, p.py, 7 * p.scale, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = palette.slate;
          ctx.font = "600 11px JetBrains Mono, monospace";
          ctx.fillText(p.label, p.px + 12, p.py + 4);
        });
      }
      ctx.restore();
    };

    if (prefersReducedMotion || isPaused) {
      renderFrame(false);
      return () => observer?.disconnect();
    }

    const loop = () => {
      renderFrame(true);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [activeMode, isPaused, harmonics, speedMultiplier, resetNonce, theme, prefersReducedMotion]);

  return (
    <section
      id="animation-lab"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      aria-labelledby="workbench-heading"
    >
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-indigo)]">
            Interactive Math &amp; Simulation Canvas
          </p>
          <h2
            id="workbench-heading"
            className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            Zero-Install Vector &amp; Physics Workbench
          </h2>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
          <Sparkles className="h-3.5 w-3.5 text-[var(--accent-emerald)]" aria-hidden="true" />
          Pure Browser HTML5 Canvas · Light/Dark Adaptive
        </span>
      </div>

      <SpotlightCard accent="indigo" className="p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="space-y-2">
              {LAB_MODES.map((item) => {
                const Icon = item.icon;
                const active = item.id === activeMode;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveMode(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? "border-indigo-600/40 bg-indigo-500/10 text-[var(--text-primary)] dark:border-indigo-400/40 dark:bg-indigo-500/15"
                        : "border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[var(--accent-indigo)]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold">{item.label}</p>
                      <p className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/70 p-4">
              {activeMode === "fourier" ? (
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                    <label htmlFor="harmonics-range">Epicycle Harmonics</label>
                    <span className="font-bold text-[var(--text-primary)]">{harmonics}</span>
                  </div>
                  <input
                    id="harmonics-range"
                    type="range"
                    min={2}
                    max={14}
                    value={harmonics}
                    onChange={(e) => setHarmonics(Number(e.target.value))}
                    className="mt-1.5 w-full accent-indigo-600 dark:accent-indigo-400"
                  />
                </div>
              ) : null}

              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                  <label htmlFor="speed-range">Simulation Speed</label>
                  <span className="font-bold text-[var(--text-primary)]">{speedMultiplier}x</span>
                </div>
                <input
                  id="speed-range"
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.25}
                  value={speedMultiplier}
                  onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-600 dark:accent-emerald-400"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                >
                  {isPaused || prefersReducedMotion ? (
                    <>
                      <Play className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                      <span>Resume</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[var(--accent-indigo)]" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setResetNonce((n) => n + 1)}
                  aria-label="Reset simulation state"
                  className="inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div
            className="flex min-h-[280px] items-stretch overflow-hidden rounded-xl border border-[var(--border-hairline)] lg:col-span-8"
            style={{ backgroundColor: theme === "light" ? "#f1f5f9" : "#0b0b10" }}
          >
            <canvas
              ref={canvasRef}
              className="block h-[280px] w-full sm:h-[340px] lg:h-full"
              aria-label="Interactive math and multi-agent graph canvas"
            />
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}

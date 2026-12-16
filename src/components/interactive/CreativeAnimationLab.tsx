import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AudioWaveform,
  Box,
  Cpu,
  Grid3x3,
  Orbit,
  Play,
  Sliders,
  Sparkles,
  Volume2,
  Zap,
} from "lucide-react";
import type { ExhibitId, FilmGrade } from "../../types/portfolio";
import { SpotlightCard } from "../layout/SpotlightCard";

interface CreativeAnimationLabProps {
  activeExhibit: ExhibitId;
  onSelectExhibit: (id: ExhibitId) => void;
  filmGrade: FilmGrade;
  onInteract?: () => void;
}

interface Ripple {
  x: number;
  y: number;
  bornAt: number;
  strength: number;
}

interface PhysicsBody {
  label: string;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  color: string;
}

const EXHIBITS: { id: ExhibitId; tabId: string; code: string; label: string; repoRef: string }[] = [
  {
    id: "manim",
    tabId: "exhibit-tab-manim",
    code: "01",
    label: "Manim Vector",
    repoRef: "ManimCommunity/manim + MakingSoftware",
  },
  {
    id: "pixelfx",
    tabId: "exhibit-tab-pixelfx",
    code: "02",
    label: "PixelFX Dither",
    repoRef: "patch-gg/pixelfx + Bao To Ripple",
  },
  {
    id: "librosa",
    tabId: "exhibit-tab-librosa",
    code: "03",
    label: "Librosa DSP",
    repoRef: "librosa/librosa + AudioInsight",
  },
  {
    id: "physics",
    tabId: "exhibit-tab-physics",
    code: "04",
    label: "3D Physics + MCP",
    repoRef: "react-three-rapier + mcp-for-blender",
  },
];

const BAYER_4X4 = [
  [0, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

const PHYSICS_LABELS = [
  "LangGraph",
  "MCP Bus",
  "Celonis",
  "BigQuery",
  "OpenCV",
  "YOLO",
  "ChromaDB",
  "FastAPI",
  "Firebase",
  "ECC-Sec",
];

function createInitialBodies(): PhysicsBody[] {
  return PHYSICS_LABELS.map((label, i) => {
    const angle = (i / PHYSICS_LABELS.length) * Math.PI * 2;
    return {
      label,
      x: Math.cos(angle) * 76,
      y: Math.sin(angle * 2) * 38,
      z: Math.sin(angle) * 76,
      vx: Math.cos(angle + 1.1) * 1.1,
      vy: Math.sin(angle * 1.7) * 0.85,
      vz: Math.sin(angle + 0.7) * 1.1,
      radius: i < 4 ? 14 : 11,
      color: i % 2 === 0 ? "#6366F1" : "#10B981",
    };
  });
}

function getGradePalette(grade: FilmGrade) {
  if (grade === "blueprint") {
    return {
      bg: "#071321",
      grid: "rgba(56, 189, 248, 0.08)",
      axis: "rgba(56, 189, 248, 0.28)",
      primary: "#38BDF8",
      secondary: "#10B981",
      highlight: "#E0F2FE",
    };
  }
  if (grade === "phosphor") {
    return {
      bg: "#060C09",
      grid: "rgba(16, 185, 129, 0.09)",
      axis: "rgba(52, 211, 153, 0.3)",
      primary: "#10B981",
      secondary: "#34D399",
      highlight: "#D1FAE5",
    };
  }
  return {
    bg: "#09090B",
    grid: "rgba(255, 255, 255, 0.05)",
    axis: "rgba(255, 255, 255, 0.16)",
    primary: "#6366F1",
    secondary: "#10B981",
    highlight: "#E0E7FF",
  };
}

export function CreativeAnimationLab({
  activeExhibit,
  onSelectExhibit,
  filmGrade,
  onInteract,
}: CreativeAnimationLabProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Exhibit 01 state
  const [harmonics, setHarmonics] = useState<number>(5);
  const [curveMode, setCurveMode] = useState<"fourier" | "lissajous" | "bezier">("fourier");

  // Exhibit 02 state
  const [pixelSize, setPixelSize] = useState<number>(8);
  const [shaderMode, setShaderMode] = useState<"ripple" | "plasma" | "automata">("ripple");

  // Exhibit 03 state
  const [carrierHz, setCarrierHz] = useState<number>(220);
  const [richness, setRichness] = useState<number>(4);
  const [chordNotice, setChordNotice] = useState<string>("Procedural formant synthesis active");

  // Exhibit 04 state
  const [gravityOn, setGravityOn] = useState<boolean>(false);
  const [cameraPreset, setCameraPreset] = useState<"orbit" | "ortho" | "dolly">("orbit");
  const [mcpLog, setMcpLog] = useState<string[]>([
    '{"jsonrpc":"2.0","method":"tools/call","params":{"name":"mcp.scene_init","nodes":10}}',
  ]);

  // Mutable animation simulation refs (zero React re-render per frame)
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const waveTraceRef = useRef<number[]>([]);
  const ripplesRef = useRef<Ripple[]>([{ x: 0.48, y: 0.5, bornAt: 0, strength: 1 }]);
  const spectrumPeaksRef = useRef<number[]>(new Array<number>(44).fill(0.15));
  const audioPulseRef = useRef<number>(0);
  const bodiesRef = useRef<PhysicsBody[]>(createInitialBodies());
  const gravityRef = useRef<boolean>(false);
  const cameraRef = useRef<"orbit" | "ortho" | "dolly">("orbit");

  useEffect(() => {
    gravityRef.current = gravityOn;
  }, [gravityOn]);

  useEffect(() => {
    cameraRef.current = cameraPreset;
  }, [cameraPreset]);

  const appendMcpCall = useCallback((toolName: string, params: Record<string, unknown>) => {
    const entry = JSON.stringify({
      jsonrpc: "2.0",
      method: "tools/call",
      params: { name: toolName, ...params },
    });
    setMcpLog((prev) => [entry, ...prev].slice(0, 4));
  }, []);

  const triggerRipple = useCallback(
    (nx = 0.5, ny = 0.5) => {
      ripplesRef.current.push({
        x: nx,
        y: ny,
        bornAt: performance.now(),
        strength: 1.25,
      });
      if (ripplesRef.current.length > 8) {
        ripplesRef.current.shift();
      }
      onInteract?.();
    },
    [onInteract]
  );

  const triggerWebAudioChord = useCallback(() => {
    audioPulseRef.current = 1.0;
    onInteract?.();
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        setChordNotice("Visual DSP chord burst triggered (WebAudio unavailable)");
        return;
      }
      const ctx = new AudioCtx();
      const notes = [261.63, 329.63, 392.0, 493.88, 587.33];
      const now = ctx.currentTime;
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq * (carrierHz / 220), now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04 + idx * 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.02);
        osc.stop(now + 0.7);
      });
      window.setTimeout(() => {
        void ctx.close().catch(() => undefined);
      }, 850);
      setChordNotice("Played Cmaj9 WebAudio synth chord -> excited 44 Mel bins");
    } catch {
      setChordNotice("Visual DSP chord burst triggered");
    }
  }, [carrierHz, onInteract]);

  const applyPhysicsImpulse = useCallback(() => {
    bodiesRef.current.forEach((b, idx) => {
      const angle = (idx / bodiesRef.current.length) * Math.PI * 2 + Math.random() * 0.4;
      b.vx += Math.cos(angle) * 3.8;
      b.vy -= 2.4 + Math.random() * 2.1;
      b.vz += Math.sin(angle) * 3.8;
    });
    appendMcpCall("blender_mcp.apply_impulse", { vector: [3.8, -2.6, 3.8], bodies: 10 });
    onInteract?.();
  }, [appendMcpCall, onInteract]);

  const togglePhysicsGravity = useCallback(() => {
    setGravityOn((prev) => {
      const next = !prev;
      appendMcpCall("blender_mcp.set_gravity", { enabled: next, z: next ? -9.81 : 0.0 });
      return next;
    });
    onInteract?.();
  }, [appendMcpCall, onInteract]);

  const switchCameraPreset = useCallback(
    (preset: "orbit" | "ortho" | "dolly") => {
      setCameraPreset(preset);
      appendMcpCall("shotcraft.camera_cut", { preset, focal_mm: preset === "dolly" ? 50 : 28 });
      onInteract?.();
    },
    [appendMcpCall, onInteract]
  );

  // Main 60fps Retina Canvas loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let startTime = performance.now();
    const palette = getGradePalette(filmGrade);

    const drawFrame = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(300, container.clientWidth);
      const height = 340;

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle coordinate grid shared across exhibits
      ctx.strokeStyle = palette.grid;
      ctx.lineWidth = 1;
      for (let gx = 0; gx < width; gx += 28) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += 28) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      if (activeExhibit === "manim") {
        // Exhibit 01: Manim Vector, Fourier Epicycles & Bezier Construction
        ctx.strokeStyle = palette.axis;
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.moveTo(width * 0.28, 12);
        ctx.lineTo(width * 0.28, height - 12);
        ctx.stroke();

        if (curveMode === "fourier") {
          let x = width * 0.25;
          let y = height / 2;
          const timeAngle = elapsed * 1.9;

          for (let i = 0; i < harmonics; i++) {
            const prevX = x;
            const prevY = y;
            const n = i * 2 + 1;
            const radius = (68 * 4) / (n * Math.PI);
            x += radius * Math.cos(n * timeAngle);
            y += radius * Math.sin(n * timeAngle);

            ctx.strokeStyle = i === 0 ? palette.primary : "rgba(255,255,255,0.16)";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(prevX, prevY, radius, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = palette.highlight;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(prevX, prevY);
            ctx.lineTo(x, y);
            ctx.stroke();

            ctx.fillStyle = palette.secondary;
            ctx.beginPath();
            ctx.arc(x, y, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }

          const traceStartX = width * 0.45;
          waveTraceRef.current.unshift(y);
          const maxTrace = Math.max(40, Math.floor(width - traceStartX - 24));
          if (waveTraceRef.current.length > maxTrace) {
            waveTraceRef.current.length = maxTrace;
          }

          // Projection horizontal link
          ctx.strokeStyle = palette.secondary;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(traceStartX, waveTraceRef.current[0] ?? y);
          ctx.stroke();
          ctx.setLineDash([]);

          // Traced waveform
          ctx.strokeStyle = palette.primary;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          waveTraceRef.current.forEach((wy, idx) => {
            const px = traceStartX + idx;
            if (idx === 0) ctx.moveTo(px, wy);
            else ctx.lineTo(px, wy);
          });
          ctx.stroke();

          ctx.fillStyle = palette.secondary;
          ctx.beginPath();
          ctx.arc(traceStartX, y, 4.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (curveMode === "lissajous") {
          const cx = width * 0.5;
          const cy = height * 0.5;
          const rx = Math.min(width * 0.36, 220);
          const ry = 115;
          const freqA = 2 + Math.floor(harmonics / 3);
          const freqB = 3 + (harmonics % 3);
          const phase =
            elapsed * 0.9 + (pointerRef.current.active ? pointerRef.current.x * 3.14 : 0.6);

          ctx.strokeStyle = palette.primary;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          const steps = 260;
          for (let s = 0; s <= steps; s++) {
            const t = (s / steps) * Math.PI * 2;
            const px = cx + rx * Math.sin(freqA * t + phase);
            const py = cy + ry * Math.sin(freqB * t);
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          const headT = (elapsed * 0.7) % (Math.PI * 2);
          const hx = cx + rx * Math.sin(freqA * headT + phase);
          const hy = cy + ry * Math.sin(freqB * headT);
          const dx = rx * freqA * Math.cos(freqA * headT + phase);
          const dy = ry * freqB * Math.cos(freqB * headT);
          const len = Math.hypot(dx, dy) || 1;
          const tx = hx + (dx / len) * 34;
          const ty = hy + (dy / len) * 34;

          ctx.strokeStyle = palette.secondary;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(hx, hy);
          ctx.lineTo(tx, ty);
          ctx.stroke();

          ctx.fillStyle = palette.highlight;
          ctx.beginPath();
          ctx.arc(hx, hy, 5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // De Casteljau Cubic Bezier Spline
          const p0 = { x: width * 0.12, y: height * 0.76 };
          const p1 = {
            x: width * 0.32,
            y: height * (0.18 + Math.sin(elapsed * 1.1) * 0.08),
          };
          const p2 = {
            x: width * (pointerRef.current.active ? Math.min(0.85, Math.max(0.45, pointerRef.current.x)) : 0.68),
            y: height * (pointerRef.current.active ? Math.min(0.85, Math.max(0.15, pointerRef.current.y)) : 0.22),
          };
          const p3 = { x: width * 0.88, y: height * 0.72 };
          const t = (Math.sin(elapsed * 0.9) + 1) * 0.5;

          const lerp = (a: { x: number; y: number }, b: { x: number; y: number }, u: number) => ({
            x: a.x + (b.x - a.x) * u,
            y: a.y + (b.y - a.y) * u,
          });

          // Control polygon
          ctx.strokeStyle = "rgba(255,255,255,0.18)";
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.lineTo(p3.x, p3.y);
          ctx.stroke();
          ctx.setLineDash([]);

          // Full cubic Bezier curve
          ctx.strokeStyle = palette.primary;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
          ctx.stroke();

          // De Casteljau handles
          const q0 = lerp(p0, p1, t);
          const q1 = lerp(p1, p2, t);
          const q2 = lerp(p2, p3, t);
          const r0 = lerp(q0, q1, t);
          const r1 = lerp(q1, q2, t);
          const pt = lerp(r0, r1, t);

          ctx.strokeStyle = palette.secondary;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(q0.x, q0.y);
          ctx.lineTo(q1.x, q1.y);
          ctx.lineTo(q2.x, q2.y);
          ctx.stroke();

          ctx.strokeStyle = palette.highlight;
          ctx.beginPath();
          ctx.moveTo(r0.x, r0.y);
          ctx.lineTo(r1.x, r1.y);
          ctx.stroke();

          [p0, p1, p2, p3].forEach((p) => {
            ctx.fillStyle = "#E4E4E7";
            ctx.beginPath();
            ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
            ctx.fill();
          });

          ctx.fillStyle = palette.secondary;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = palette.highlight;
          ctx.font = "11px JetBrains Mono, monospace";
          ctx.fillText(`t = ${t.toFixed(2)}`, pt.x + 10, pt.y - 10);
        }
      } else if (activeExhibit === "pixelfx") {
        // Exhibit 02: PixelFX 4x4 Bayer Ordered Dither + Interactive Ripple Pond
        const step = pixelSize;
        const cols = Math.ceil(width / step);
        const rows = Math.ceil(height / step);

        ripplesRef.current = ripplesRef.current.filter((rp) => now - rp.bornAt < 4500);

        for (let row = 0; row < rows; row++) {
          const py = row * step;
          for (let col = 0; col < cols; col++) {
            const px = col * step;
            let energy = 0;

            if (shaderMode === "ripple") {
              const baseWave =
                0.28 +
                0.18 * Math.sin(col * 0.24 - elapsed * 2.4) * Math.cos(row * 0.21 + elapsed * 1.7);
              energy = baseWave;
              for (const rp of ripplesRef.current) {
                const age = (now - rp.bornAt) * 0.001;
                const dist = Math.hypot(px - rp.x * width, py - rp.y * height);
                const ring = Math.sin(dist * 0.065 - age * 7.5) * Math.exp(-dist * 0.0065) * Math.exp(-age * 0.55);
                energy += ring * 0.65 * rp.strength;
              }
            } else if (shaderMode === "plasma") {
              const v1 = Math.sin(col * 0.16 + elapsed * 2.1);
              const v2 = Math.sin(row * 0.18 - elapsed * 1.6);
              const v3 = Math.sin((col + row) * 0.11 + elapsed * 1.3);
              energy = (v1 + v2 + v3 + 3) / 6;
            } else {
              const seed = Math.sin(col * 12.9898 + row * 78.233 + Math.floor(elapsed * 4) * 0.37) * 43758.5453;
              const frac = seed - Math.floor(seed);
              const radial = Math.max(
                0,
                1 - Math.hypot(px - width * pointerRef.current.x, py - height * pointerRef.current.y) / 220
              );
              energy = frac * 0.52 + radial * 0.58;
            }

            const clamped = Math.max(0, Math.min(1, energy));
            const threshold = BAYER_4X4[row & 3][col & 3];
            if (clamped > threshold) {
              ctx.fillStyle = clamped > 0.72 ? palette.secondary : palette.primary;
              ctx.globalAlpha = 0.25 + clamped * 0.68;
              ctx.fillRect(px + 1, py + 1, Math.max(1, step - 2), Math.max(1, step - 2));
            }
          }
        }
        ctx.globalAlpha = 1;
      } else if (activeExhibit === "librosa") {
        // Exhibit 03: Librosa Dual Oscilloscope + 44-Bin Mel Spectrum Analyzer
        audioPulseRef.current = Math.max(0, audioPulseRef.current * 0.94);
        const pulse = audioPulseRef.current;

        const splitY = 128;
        ctx.strokeStyle = palette.axis;
        ctx.beginPath();
        ctx.moveTo(0, splitY);
        ctx.lineTo(width, splitY);
        ctx.stroke();

        // Top Oscilloscope
        ctx.strokeStyle = palette.secondary;
        ctx.lineWidth = 2;
        ctx.beginPath();
        const waveSamples = 160;
        const baseFreqScale = carrierHz / 110;
        for (let i = 0; i <= waveSamples; i++) {
          const u = i / waveSamples;
          const x = u * width;
          let sum = 0;
          for (let h = 1; h <= richness; h++) {
            sum +=
              (Math.sin(u * Math.PI * 2 * baseFreqScale * h + elapsed * (3.2 + h * 0.9)) / h) *
              (1 + pulse * 0.7);
          }
          const y = splitY * 0.5 + sum * 26;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Bottom 44-bin Mel Spectrogram Bars + Peak Hold
        const bins = 44;
        const padX = 24;
        const usableW = width - padX * 2;
        const gap = 4;
        const barW = Math.max(3, (usableW - gap * (bins - 1)) / bins);
        const baseLine = height - 24;
        const maxBarH = height - splitY - 40;

        for (let b = 0; b < bins; b++) {
          const norm = b / bins;
          const formant1 = Math.exp(-Math.pow((norm - 0.18) * 5.2, 2));
          const formant2 = Math.exp(-Math.pow((norm - (0.35 + (carrierHz - 120) / 800)) * 5.6, 2));
          const mod =
            0.35 +
            0.35 * Math.sin(elapsed * 4.5 + b * 0.42) +
            0.25 * Math.cos(elapsed * 2.7 - b * 0.28);
          const amp = Math.min(
            1,
            Math.max(0.08, (formant1 * 0.6 + formant2 * (0.45 + richness * 0.08) + 0.14) * mod + pulse * (1 - norm * 0.5) * 0.55)
          );

          if (amp > spectrumPeaksRef.current[b]) {
            spectrumPeaksRef.current[b] = amp;
          } else {
            spectrumPeaksRef.current[b] = Math.max(amp, spectrumPeaksRef.current[b] - 0.008);
          }

          const bh = amp * maxBarH;
          const bx = padX + b * (barW + gap);
          const by = baseLine - bh;
          ctx.fillStyle = b % 3 === 0 ? palette.secondary : palette.primary;
          ctx.fillRect(bx, by, barW, bh);

          const peakY = baseLine - spectrumPeaksRef.current[b] * maxBarH - 3;
          ctx.fillStyle = palette.highlight;
          ctx.fillRect(bx, peakY, barW, 2);
        }
      } else {
        // Exhibit 04: 3D Physics Lattice & MCP Scene Bridge
        const bodies = bodiesRef.current;
        const cam = cameraRef.current;
        const grav = gravityRef.current;

        const rotY =
          cam === "ortho"
            ? elapsed * 0.18
            : elapsed * 0.42 + (pointerRef.current.active ? (pointerRef.current.x - 0.5) * 1.4 : 0);
        const rotX = cam === "ortho" ? 1.15 : cam === "dolly" ? 0.24 : 0.38;
        const fov = cam === "dolly" ? 430 : 340;
        const halfBox = 128;

        // Physics integration step
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          if (grav) {
            b.vy += 0.18;
          } else {
            // Gentle spring pull toward origin so orbital lattice coheres
            b.vx += -b.x * 0.0014;
            b.vy += -b.y * 0.0016;
            b.vz += -b.z * 0.0014;
          }

          b.vx *= 0.992;
          b.vy *= 0.992;
          b.vz *= 0.992;
          b.x += b.vx;
          b.y += b.vy;
          b.z += b.vz;

          const limit = halfBox - b.radius;
          if (b.x > limit) { b.x = limit; b.vx *= -0.86; }
          if (b.x < -limit) { b.x = -limit; b.vx *= -0.86; }
          if (b.y > limit * 0.72) {
            b.y = limit * 0.72;
            b.vy *= grav ? -0.78 : -0.86;
          }
          if (b.y < -limit * 0.72) { b.y = -limit * 0.72; b.vy *= -0.86; }
          if (b.z > limit) { b.z = limit; b.vz *= -0.86; }
          if (b.z < -limit) { b.z = -limit; b.vz *= -0.86; }
        }

        // Pairwise elastic collision resolution
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dz = b.z - a.z;
            const dist = Math.hypot(dx, dy, dz) || 0.001;
            const minDist = a.radius + b.radius + 14;
            if (dist < minDist) {
              const overlap = (minDist - dist) * 0.5;
              const nx = dx / dist;
              const ny = dy / dist;
              const nz = dz / dist;
              a.x -= nx * overlap;
              a.y -= ny * overlap;
              a.z -= nz * overlap;
              b.x += nx * overlap;
              b.y += ny * overlap;
              b.z += nz * overlap;
              a.vx -= nx * 0.25;
              a.vy -= ny * 0.25;
              a.vz -= nz * 0.25;
              b.vx += nx * 0.25;
              b.vy += ny * 0.25;
              b.vz += nz * 0.25;
            }
          }
        }

        const project = (px: number, py: number, pz: number) => {
          const cosY = Math.cos(rotY);
          const sinY = Math.sin(rotY);
          const cosX = Math.cos(rotX);
          const sinX = Math.sin(rotX);
          const x1 = px * cosY - pz * sinY;
          const z1 = px * sinY + pz * cosY;
          const y2 = py * cosX - z1 * sinX;
          const z2 = py * sinX + z1 * cosX;
          const scale = fov / (fov + z2 + 240);
          return {
            sx: width * 0.5 + x1 * scale,
            sy: height * 0.5 + y2 * scale,
            scale,
            depth: z2,
          };
        };

        // Wireframe bounding cube edges
        const cyLim = halfBox * 0.72;
        const corners = [
          [-halfBox, -cyLim, -halfBox],
          [halfBox, -cyLim, -halfBox],
          [halfBox, cyLim, -halfBox],
          [-halfBox, cyLim, -halfBox],
          [-halfBox, -cyLim, halfBox],
          [halfBox, -cyLim, halfBox],
          [halfBox, cyLim, halfBox],
          [-halfBox, cyLim, halfBox],
        ].map(([cx0, cy0, cz0]) => project(cx0, cy0, cz0));

        const boxEdges = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [0, 4], [1, 5], [2, 6], [3, 7],
        ];
        ctx.strokeStyle = palette.axis;
        ctx.lineWidth = 1;
        boxEdges.forEach(([u, v]) => {
          ctx.beginPath();
          ctx.moveTo(corners[u].sx, corners[u].sy);
          ctx.lineTo(corners[v].sx, corners[v].sy);
          ctx.stroke();
        });

        // Project bodies & sort back-to-front
        const projected = bodies
          .map((body, idx) => ({
            idx,
            body,
            proj: project(body.x, body.y, body.z),
          }))
          .sort((a, b) => b.proj.depth - a.proj.depth);

        // Draw spring lattice links between nearby nodes
        ctx.strokeStyle = "rgba(255,255,255,0.12)";
        ctx.lineWidth = 1;
        for (let i = 0; i < projected.length; i++) {
          const next = projected[(i + 1) % projected.length];
          ctx.beginPath();
          ctx.moveTo(projected[i].proj.sx, projected[i].proj.sy);
          ctx.lineTo(next.proj.sx, next.proj.sy);
          ctx.stroke();
        }

        // Draw 3D spheres + monospace labels
        for (const item of projected) {
          const { body, proj } = item;
          const r = body.radius * proj.scale;
          ctx.fillStyle = body.color;
          ctx.globalAlpha = 0.85;
          ctx.beginPath();
          ctx.arc(proj.sx, proj.sy, r, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = 1;
          ctx.strokeStyle = palette.highlight;
          ctx.lineWidth = 1.1;
          ctx.stroke();

          ctx.fillStyle = "#F4F4F5";
          ctx.font = "10.5px JetBrains Mono, monospace";
          ctx.textAlign = "center";
          ctx.fillText(body.label, proj.sx, proj.sy - r - 5);
        }
        ctx.textAlign = "left";
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeExhibit, curveMode, filmGrade, harmonics, pixelSize, richness, carrierHz, shaderMode]);

  const activeMeta = EXHIBITS.find((e) => e.id === activeExhibit) ?? EXHIBITS[0];

  return (
    <section
      id="workbench"
      className="border-b border-white/[0.08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col justify-between gap-4 xl:flex-row xl:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
              FIG_002 // INTERACTIVE MOTION &amp; SIMULATION WORKBENCH
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Browser-Native Creative Engineering Lab
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Four real-time HTML5 Canvas &amp; WebAudio simulations adapted from{" "}
              <span className="font-mono text-zinc-200">Manim</span>,{" "}
              <span className="font-mono text-zinc-200">PixelFX</span>,{" "}
              <span className="font-mono text-zinc-200">Librosa</span>,{" "}
              <span className="font-mono text-zinc-200">React-Three-Rapier</span>, and{" "}
              <span className="font-mono text-zinc-200">MCP-for-Blender</span>—running
              natively at 60fps with zero desktop installs.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Creative simulation exhibits"
            className="flex flex-wrap gap-1 rounded-xl border border-white/[0.08] bg-[#121216] p-1 sm:flex-nowrap"
          >
            {EXHIBITS.map((ex) => {
              const active = ex.id === activeExhibit;
              return (
                <button
                  key={ex.id}
                  id={ex.tabId}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    onSelectExhibit(ex.id);
                    onInteract?.();
                  }}
                  className={`relative whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                    active ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="exhibitTabPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg border border-indigo-500/40 bg-indigo-500/20"
                    />
                  )}
                  <span className="relative z-10">
                    {ex.code} · {ex.label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <SpotlightCard
          accent={activeExhibit === "pixelfx" || activeExhibit === "librosa" ? "emerald" : "indigo"}
          className="mt-8 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-200">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span>
                Exhibit {activeMeta.code} — {activeMeta.label}
              </span>
            </div>
            <span className="font-mono text-[11px] text-zinc-400">
              Inspired by: {activeMeta.repoRef}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Interactive 60fps Canvas */}
            <div className="lg:col-span-8">
              <div
                ref={containerRef}
                className="phosphor-scanlines relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B]"
              >
                <canvas
                  ref={canvasRef}
                  aria-label={`${activeMeta.label} interactive simulation canvas`}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    pointerRef.current = {
                      x: (e.clientX - rect.left) / Math.max(1, rect.width),
                      y: (e.clientY - rect.top) / Math.max(1, rect.height),
                      active: true,
                    };
                  }}
                  onMouseLeave={() => {
                    pointerRef.current.active = false;
                  }}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
                    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
                    if (activeExhibit === "pixelfx") {
                      triggerRipple(nx, ny);
                    } else if (activeExhibit === "physics") {
                      applyPhysicsImpulse();
                    } else {
                      onInteract?.();
                    }
                  }}
                  className="block h-[340px] w-full cursor-crosshair"
                />
                <div className="pointer-events-none absolute bottom-2.5 left-3 rounded-md border border-white/[0.08] bg-[#09090B]/80 px-2.5 py-1 font-mono text-[10px] text-zinc-400">
                  {activeExhibit === "pixelfx"
                    ? "Click canvas to drop a ripple wave"
                    : activeExhibit === "physics"
                    ? "Move pointer to orbit · Click canvas to fire MCP impulse"
                    : activeExhibit === "manim"
                    ? "Move pointer across canvas to modulate parametric phase"
                    : "Adjust pitch/harmonics or trigger WebAudio Cmaj9 chord"}
                </div>
              </div>
            </div>

            {/* Exhibit Controls & Telemetry */}
            <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#09090B]/85 p-4 lg:col-span-4">
              {activeExhibit === "manim" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-indigo-300">
                    <Orbit className="h-4 w-4" />
                    <span>VECTOR &amp; CURVE PARAMETERS</span>
                  </div>

                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-300">
                      <span>Harmonics (N)</span>
                      <span className="text-emerald-400">{harmonics}</span>
                    </div>
                    <input
                      id="manim-harmonics-slider"
                      type="range"
                      min={1}
                      max={9}
                      value={harmonics}
                      onChange={(e) => {
                        setHarmonics(Number(e.target.value));
                        onInteract?.();
                      }}
                      className="mt-2 w-full accent-indigo-500"
                    />
                  </div>

                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Curve Mode
                    </div>
                    <div className="mt-2 grid grid-cols-1 gap-1.5">
                      {[
                        { id: "fourier" as const, label: "Fourier Square Epicycles" },
                        { id: "lissajous" as const, label: "Lissajous Phase + Tangent" },
                        { id: "bezier" as const, label: "De Casteljau Bezier Spline" },
                      ].map((m) => (
                        <button
                          key={m.id}
                          id={`manim-mode-${m.id}`}
                          type="button"
                          onClick={() => {
                            setCurveMode(m.id);
                            onInteract?.();
                          }}
                          className={`rounded-lg border px-3 py-2 text-left font-mono text-xs transition-colors ${
                            curveMode === m.id
                              ? "border-indigo-500/40 bg-indigo-500/15 text-indigo-200"
                              : "border-white/[0.08] bg-[#121216] text-zinc-400 hover:text-zinc-200"
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeExhibit === "pixelfx" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-emerald-300">
                    <Grid3x3 className="h-4 w-4" />
                    <span>4×4 BAYER DITHER MATRIX</span>
                  </div>

                  <button
                    id="pixelfx-pulse-btn"
                    type="button"
                    onClick={() => triggerRipple(0.5, 0.5)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500/20 px-4 py-2.5 font-mono text-xs font-medium text-emerald-200 border border-emerald-500/40 transition-colors hover:bg-emerald-500/30"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>Drop Ripple Pulse</span>
                  </button>

                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Pixel Quantization Cell
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      {[6, 9, 12].map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => {
                            setPixelSize(sz);
                            onInteract?.();
                          }}
                          className={`rounded-lg border py-1.5 font-mono text-xs ${
                            pixelSize === sz
                              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200"
                              : "border-white/[0.08] bg-[#121216] text-zinc-400"
                          }`}
                        >
                          {sz}px
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Shader Algorithm
                    </div>
                    <div className="mt-2 grid grid-cols-1 gap-1.5">
                      {[
                        { id: "ripple" as const, label: "Interactive Ripple Pond" },
                        { id: "plasma" as const, label: "Trig Interference Plasma" },
                        { id: "automata" as const, label: "Pointer Automata Field" },
                      ].map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            setShaderMode(s.id);
                            onInteract?.();
                          }}
                          className={`rounded-lg border px-3 py-1.5 text-left font-mono text-xs ${
                            shaderMode === s.id
                              ? "border-indigo-500/40 bg-indigo-500/15 text-indigo-200"
                              : "border-white/[0.08] bg-[#121216] text-zinc-400"
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeExhibit === "librosa" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-emerald-300">
                    <AudioWaveform className="h-4 w-4" />
                    <span>SPECTRAL DSP CONTROLS</span>
                  </div>

                  <button
                    id="librosa-chord-btn"
                    type="button"
                    onClick={triggerWebAudioChord}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/20 px-4 py-2.5 font-mono text-xs font-medium text-indigo-200 transition-colors hover:bg-indigo-500/30"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Trigger WebAudio Cmaj9 Chord</span>
                  </button>

                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-300">
                      <span>Carrier Pitch</span>
                      <span className="text-emerald-400">{carrierHz} Hz</span>
                    </div>
                    <input
                      type="range"
                      min={120}
                      max={440}
                      value={carrierHz}
                      onChange={(e) => {
                        setCarrierHz(Number(e.target.value));
                        onInteract?.();
                      }}
                      className="mt-2 w-full accent-emerald-500"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-300">
                      <span>Harmonic Richness</span>
                      <span className="text-indigo-300">{richness}x</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={6}
                      value={richness}
                      onChange={(e) => {
                        setRichness(Number(e.target.value));
                        onInteract?.();
                      }}
                      className="mt-2 w-full accent-indigo-500"
                    />
                  </div>

                  <p className="rounded-lg border border-white/[0.06] bg-[#121216] p-2.5 font-mono text-[10.5px] text-zinc-400">
                    {chordNotice}
                  </p>
                </div>
              )}

              {activeExhibit === "physics" && (
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 font-mono text-xs text-indigo-300">
                    <Box className="h-4 w-4" />
                    <span>MCP SCENE &amp; SHOT CONSOLE</span>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    <button
                      id="mcp-impulse-btn"
                      type="button"
                      onClick={applyPhysicsImpulse}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/20 px-3 py-2 font-mono text-xs text-indigo-200 transition-colors hover:bg-indigo-500/30"
                    >
                      <Zap className="h-3.5 w-3.5" />
                      <span>mcp.apply_impulse()</span>
                    </button>

                    <button
                      id="mcp-gravity-btn"
                      type="button"
                      onClick={togglePhysicsGravity}
                      className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2 font-mono text-xs transition-colors ${
                        gravityOn
                          ? "border-emerald-500/45 bg-emerald-500/20 text-emerald-200"
                          : "border-white/[0.1] bg-[#121216] text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      <Sliders className="h-3.5 w-3.5" />
                      <span>
                        {gravityOn ? "Gravity: -9.81 m/s²" : "Gravity: Zero-G Orbital"}
                      </span>
                    </button>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      shotcraft.set_camera()
                    </div>
                    <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                      {(["orbit", "ortho", "dolly"] as const).map((cam) => (
                        <button
                          key={cam}
                          type="button"
                          onClick={() => switchCameraPreset(cam)}
                          className={`rounded-lg border py-1.5 font-mono text-[11px] capitalize ${
                            cameraPreset === cam
                              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200"
                              : "border-white/[0.08] bg-[#121216] text-zinc-400"
                          }`}
                        >
                          {cam}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      <Cpu className="h-3 w-3" />
                      <span>Live JSON-RPC Tool Feed</span>
                    </div>
                    <div className="mt-1.5 max-h-28 space-y-1 overflow-y-auto rounded-lg border border-white/[0.06] bg-[#121216] p-2 font-mono text-[10px] text-emerald-300">
                      {mcpLog.map((line, i) => (
                        <div key={`${i}-${line.slice(0, 20)}`} className="break-all">
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-4 border-t border-white/[0.06] pt-3 font-mono text-[10px] text-zinc-500">
                RENDERER: HTML5 CANVAS 2D // 60FPS // ZERO WASM INSTALL
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../data/portfolioData";
import type { GeneratedProject } from "../../types/portfolio";

interface DraggableWorkCarouselProps {
  onSelectProject: (project: GeneratedProject) => void;
}

const CARD_GRADIENTS = [
  "from-indigo-500/15 via-violet-500/10 to-transparent border-indigo-500/20",
  "from-emerald-500/15 via-teal-500/10 to-transparent border-emerald-500/20",
  "from-blue-500/15 via-indigo-500/10 to-transparent border-blue-500/20",
  "from-purple-500/15 via-fuchsia-500/10 to-transparent border-purple-500/20",
  "from-teal-500/15 via-emerald-500/10 to-transparent border-teal-500/20",
  "from-indigo-500/15 via-sky-500/10 to-transparent border-indigo-500/20",
];

function wrapOffset(val: number, halfWidth: number): number {
  if (halfWidth <= 0) return val;
  let next = val;
  while (next <= -halfWidth) next += halfWidth;
  while (next > 0) next -= halfWidth;
  return next;
}

export function DraggableWorkCarousel({ onSelectProject }: DraggableWorkCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const featured = PROJECTS.filter((p) => p.featured);
  const loopedProjects = [...featured, ...featured];

  useAnimationFrame((_, delta) => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const current = x.get();
    if (isDragging) {
      const wrapped = wrapOffset(current, halfWidth);
      if (wrapped !== current) x.set(wrapped);
      return;
    }

    if (isHovered || prefersReducedMotion) return;

    const speedPxPerMs = 0.045;
    const next = wrapOffset(current - delta * speedPxPerMs, halfWidth);
    x.set(next);
  });

  return (
    <section
      id="work"
      aria-label="Featured work showcase carousel"
      className="relative py-8 sm:py-12"
    >
      <div
        className="relative w-full overflow-hidden py-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Subtle Edge Fade Masks so cards never look harshly clipped */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[var(--bg-canvas)] to-transparent sm:w-16"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[var(--bg-canvas)] to-transparent sm:w-16"
        />

        <motion.div
          ref={trackRef}
          style={{ x }}
          drag="x"
          dragMomentum={false}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => {
            setIsDragging(false);
            const track = trackRef.current;
            if (track) {
              x.set(wrapOffset(x.get(), track.scrollWidth / 2));
            }
          }}
          className="flex w-max cursor-grab gap-5 px-4 active:cursor-grabbing sm:gap-6"
        >
          {loopedProjects.map((project, idx) => (
            <motion.div
              key={`${project.id}-${idx}`}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className={`flex w-[290px] shrink-0 flex-col justify-between rounded-2xl border bg-gradient-to-br bg-[var(--bg-surface)] p-6 shadow-cardLight dark:shadow-cardDark sm:w-[340px] sm:p-7 ${
                CARD_GRADIENTS[idx % CARD_GRADIENTS.length]
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-indigo)]">
                    {project.domainTag}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect ${project.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.tagline}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-4">
                {project.stack.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom "← DRAG ME →" Pill */}
      <div className="mt-4 flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2 font-mono text-[11px] font-bold tracking-[0.18em] text-[var(--text-primary)] shadow-pill">
          ← DRAG ME →
        </span>
      </div>
    </section>
  );
}

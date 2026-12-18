import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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

export function DraggableWorkCarousel({ onSelectProject }: DraggableWorkCarouselProps) {
  const prefersReducedMotion = useReducedMotion();
  const featured = PROJECTS.filter((p) => p.featured);
  const total = featured.length;

  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || total <= 3) return;
    const timer = window.setInterval(() => {
      setStartIndex((prev) => (prev + 1) % total);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, total]);

  const visibleCount = Math.min(3, total);
  const visibleCards = Array.from({ length: visibleCount }, (_, offset) => {
    const idx = (startIndex + offset) % total;
    return { project: featured[idx], originalIdx: idx };
  });

  return (
    <section
      id="work"
      aria-label="Featured work showcase"
      className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="grid grid-cols-1 gap-6 py-2 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleCards.map(({ project, originalIdx }) => (
            <motion.div
              key={project.id}
              layout
              initial={prefersReducedMotion ? false : { opacity: 0, x: 24, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: -24, scale: 0.98 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{
                layout: { type: "spring", stiffness: 260, damping: 28 },
                opacity: { duration: 0.28 },
                x: { type: "spring", stiffness: 260, damping: 28 },
              }}
              className={`flex h-full flex-col justify-between rounded-2xl border bg-gradient-to-br bg-[var(--bg-surface)] p-6 shadow-cardLight dark:shadow-cardDark sm:p-7 ${
                CARD_GRADIENTS[originalIdx % CARD_GRADIENTS.length]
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
        </AnimatePresence>
      </div>
    </section>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { FLAGSHIP_PROJECTS } from "../../data/portfolioData";
import type { FlagshipProject, PillarCategory } from "../../types/portfolio";
import { renderInlineCode } from "../../utils/inlineCode";
import { GitHubIcon } from "../layout/BrandIcons";
import { SpotlightCard } from "../layout/SpotlightCard";

interface FlagshipProjectsGridProps {
  onSelectProject: (project: FlagshipProject) => void;
}

const PROJECT_FILTERS: { id: PillarCategory; label: string }[] = [
  { id: "all", label: "All Blueprints (6)" },
  { id: "agentic-ai", label: "Agentic AI & RAG" },
  { id: "data-process", label: "Data & Process" },
  { id: "vision-ml", label: "Computer Vision" },
];

export function FlagshipProjectsGrid({
  onSelectProject,
}: FlagshipProjectsGridProps) {
  const [filter, setFilter] = useState<PillarCategory>("all");

  const projects =
    filter === "all"
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="border-t border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              FIG_004 // CASE STUDIES &amp; SYSTEM BLUEPRINTS
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Interactive Architecture Case Studies
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Select any project card to open the slide-over System Blueprint Drawer
              with problem statements, interactive node diagrams, and ASCII specs.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-[#121216] p-1">
            {PROJECT_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`project-filter-${tab.id}`}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-200"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => {
            const isEmerald = project.accent === "emerald";
            const indexTag = String(idx + 1).padStart(2, "0");
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <SpotlightCard
                  id={`project-card-${project.id}`}
                  accent={project.accent}
                  className="flex h-full flex-col justify-between p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                          isEmerald
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : "border-indigo-500/30 bg-indigo-500/10 text-indigo-300"
                        }`}
                      >
                        {indexTag}. {project.categoryLabel}
                      </span>

                      <div className="flex items-center gap-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} live deployment`}
                            className="rounded p-1 text-emerald-400 transition-colors hover:bg-white/5"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="rounded p-1 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold leading-snug text-zinc-50">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-zinc-400">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {renderInlineCode(project.summary)}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {project.metrics.slice(0, 2).map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-lg border border-white/[0.06] bg-[#09090B]/70 px-2.5 py-2"
                        >
                          <div className="font-mono text-[10px] text-zinc-500">
                            {metric.label}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] font-medium text-zinc-200">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-white/[0.08] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/[0.06] bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      id={`open-blueprint-${project.id}`}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className={`mt-4 inline-flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 font-mono text-xs font-medium transition-colors ${
                        isEmerald
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20"
                          : "border-indigo-500/30 bg-indigo-500/10 text-indigo-200 hover:bg-indigo-500/20"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Layers className="h-3.5 w-3.5" />
                        Open System Blueprint
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

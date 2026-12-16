import { motion } from "framer-motion";
import { ArrowDownRight, Award, Code2, Copy, Mail, MapPin, Sparkles } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "../layout/BrandIcons";
import { AgenticFlowVisualizer } from "./AgenticFlowVisualizer";

interface HeroSectionProps {
  onCopyEmail: () => void;
  onFlowInteract?: () => void;
}

export function HeroSection({ onCopyEmail, onFlowInteract }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative border-b border-white/[0.08] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Engineering Identity & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-emerald-400">
              <span>FIG_001 // {PROFILE.availability}</span>
            </div>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
              {PROFILE.name}
            </h1>

            <p className="mt-3 text-lg font-medium leading-snug text-indigo-300 sm:text-xl">
              {PROFILE.headline}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {PROFILE.summary}
            </p>

            {/* Arthur Chen / Terminal craft manifesto lines */}
            <div className="mt-4 space-y-1 rounded-xl border border-white/[0.08] bg-[#121216]/80 px-3.5 py-2.5 font-mono text-[11px] text-zinc-300">
              <div>&gt; {PROFILE.education}</div>
              <div>&gt; Agentic AI · Celonis Process Mining · OpenCV Vision</div>
              <div className="text-emerald-400">
                &gt; Motion is meaning: deterministic architecture, 60fps clarity.
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                {PROFILE.location}
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="#workbench"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-400"
              >
                <Sparkles className="h-4 w-4" />
                <span>Launch Motion Lab</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-sm font-medium text-emerald-200 transition-colors hover:bg-emerald-500/20"
              >
                <span>Blueprints</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                id="hero-copy-email"
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#121216] px-3.5 py-2.5 font-mono text-xs text-zinc-200 transition-colors hover:border-indigo-500/40 hover:text-white"
              >
                <Copy className="h-3.5 w-3.5 text-indigo-400" />
                <span>Copy Email</span>
              </button>

              <a
                id="hero-mailto"
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-transparent px-3 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-emerald-400" />
                <span>Mailto</span>
              </a>
            </div>

            {/* External Profile Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#121216] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#121216] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.skillsGoogle}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#121216] px-2.5 py-1.5 font-mono text-[11px] text-emerald-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-200"
              >
                <Award className="h-3.5 w-3.5" />
                <span>Google Skills</span>
              </a>
              <a
                href={PROFILE.googleDev}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#121216] px-2.5 py-1.5 font-mono text-[11px] text-indigo-300 transition-colors hover:border-indigo-500/40 hover:text-indigo-200"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>Google Dev</span>
              </a>
              <a
                href={PROFILE.codeforces}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#121216] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>Codeforces</span>
              </a>
            </div>

            {/* Verified Telemetry Strip */}
            <div className="mt-7 grid grid-cols-2 gap-2.5">
              {PROFILE.heroMetrics.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.08] bg-[#121216] px-3.5 py-2.5"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {item.label}
                  </div>
                  <div
                    className={`mt-1 font-mono text-xs font-semibold ${
                      item.accent === "emerald"
                        ? "text-emerald-400"
                        : "text-indigo-300"
                    }`}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Live Interactive Pipeline Visualizer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <AgenticFlowVisualizer onInteract={onFlowInteract} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

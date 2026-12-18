import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "../layout/BrandIcons";

interface HeroSectionProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  onOpenContactModal: () => void;
}

export function HeroSection({
  onCopyEmail,
  emailCopied,
  onOpenContactModal,
}: HeroSectionProps) {
  const [fanned, setFanned] = useState(false);

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16 md:pb-20 md:pt-20"
      aria-labelledby="hero-heading"
    >
      <div className="flex flex-col items-center text-center">
        {/* Centered Vertical Oval Portrait with Hover/Tap Fanned Social Ovals */}
        <div
          className="relative flex items-center justify-center py-4"
          onMouseEnter={() => setFanned(true)}
          onMouseLeave={() => setFanned(false)}
        >
          {/* Left Fanned Card 1: GitHub */}
          <motion.a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            initial={false}
            animate={
              fanned
                ? { x: -136, y: -10, rotate: -14, opacity: 1, scale: 1 }
                : { x: -24, y: 8, rotate: -4, opacity: 0, scale: 0.86 }
            }
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className="hidden sm:flex absolute z-10 h-20 w-16 flex-col items-center justify-center gap-1 rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-pill hover:border-indigo-500/50"
          >
            <GitHubIcon className="h-5 w-5 text-[var(--text-primary)]" />
            <span className="font-mono text-[9px] font-semibold text-[var(--text-muted)]">
              GitHub
            </span>
          </motion.a>

          {/* Left Fanned Card 2: Google Skills */}
          <motion.a
            href={PROFILE.googleSkillsUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Google Cloud Skills profile"
            initial={false}
            animate={
              fanned
                ? { x: -82, y: 26, rotate: -8, opacity: 1, scale: 1 }
                : { x: -12, y: 12, rotate: -2, opacity: 0, scale: 0.86 }
            }
            transition={{ type: "spring", stiffness: 280, damping: 22, delay: 0.03 }}
            className="hidden sm:flex absolute z-10 h-20 w-16 flex-col items-center justify-center gap-1 rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-pill hover:border-emerald-500/50"
          >
            <Award className="h-5 w-5 text-[var(--accent-emerald)]" />
            <span className="font-mono text-[9px] font-semibold text-[var(--text-muted)]">
              43 Badges
            </span>
          </motion.a>

          {/* Right Fanned Card 1: LinkedIn */}
          <motion.a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            initial={false}
            animate={
              fanned
                ? { x: 82, y: 26, rotate: 8, opacity: 1, scale: 1 }
                : { x: 12, y: 12, rotate: 2, opacity: 0, scale: 0.86 }
            }
            transition={{ type: "spring", stiffness: 280, damping: 22, delay: 0.03 }}
            className="hidden sm:flex absolute z-10 h-20 w-16 flex-col items-center justify-center gap-1 rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-pill hover:border-indigo-500/50"
          >
            <LinkedInIcon className="h-5 w-5 text-[#0A66C2]" />
            <span className="font-mono text-[9px] font-semibold text-[var(--text-muted)]">
              LinkedIn
            </span>
          </motion.a>

          {/* Right Fanned Card 2: Contact / Message */}
          <motion.button
            type="button"
            onClick={onOpenContactModal}
            aria-label="Open message drawer"
            initial={false}
            animate={
              fanned
                ? { x: 136, y: -10, rotate: 14, opacity: 1, scale: 1 }
                : { x: 24, y: 8, rotate: 4, opacity: 0, scale: 0.86 }
            }
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className="hidden sm:flex absolute z-10 h-20 w-16 flex-col items-center justify-center gap-1 rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-pill hover:border-emerald-500/50"
          >
            <Mail className="h-5 w-5 text-[var(--accent-indigo)]" />
            <span className="font-mono text-[9px] font-semibold text-[var(--text-muted)]">
              Message
            </span>
          </motion.button>

          {/* Center Oval Portrait */}
          <motion.button
            type="button"
            onClick={() => setFanned((prev) => !prev)}
            aria-label="Toggle quick profile links around portrait"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="relative z-20 h-32 w-24 overflow-hidden rounded-[999px] border-2 border-[var(--bg-surface)] bg-[var(--bg-elevated)] shadow-cardLight dark:shadow-cardDark sm:h-36 sm:w-28"
          >
            <img
              src={PROFILE.portraitPath}
              alt="Sarvesh Kumar Roy portrait"
              className="h-full w-full object-cover object-top"
            />
          </motion.button>

          {/* Green Available Status Dot */}
          <span
            title="Junior AI/ML Engineer @ ThirdEye AI (JBM Group)"
            className="absolute right-1 top-5 z-30 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--bg-canvas)] bg-[#22C55E]"
          >
            <span className="h-2 w-2 animate-ping rounded-full bg-[#22C55E] opacity-75" />
          </span>
        </div>

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)] sm:text-xs"
        >
          {PROFILE.eyebrow} · SINCE {PROFILE.roleSince.toUpperCase()}
        </motion.p>

        {/* Signature Mixed Sans + Italic Serif Display Headline */}
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="mt-4 text-5xl font-light tracking-[-0.03em] text-[var(--text-primary)] sm:text-7xl lg:text-[5.5rem] lg:leading-[1.02]"
        >
          <span className="block">Our paths</span>
          <span className="block font-serif italic font-normal text-[var(--text-primary)]">
            just crossed.
          </span>
        </motion.h1>

        {/* Mobile/Quick Social & Email Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
        >
          <button
            id="hero-copy-email"
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs font-medium text-[var(--text-primary)] shadow-sm transition-colors hover:border-emerald-500/45"
          >
            {emailCopied ? (
              <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
            )}
            <span>{emailCopied ? "Copied!" : PROFILE.email}</span>
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

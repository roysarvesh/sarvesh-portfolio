import { ArrowUpRight, Copy, FileText, Mail } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { SpotlightCard } from "./SpotlightCard";

interface FooterProps {
  onCopyEmail: () => void;
}

export function Footer({ onCopyEmail }: FooterProps) {
  const externalProfiles = [
    { label: "GitHub (@roysarvesh)", href: PROFILE.github, icon: GitHubIcon },
    { label: "LinkedIn", href: PROFILE.linkedin, icon: LinkedInIcon },
    { label: "Google Skills (Diamond)", href: PROFILE.skillsGoogle, icon: ArrowUpRight },
    { label: "Google Developer Program", href: PROFILE.googleDev, icon: ArrowUpRight },
    { label: "Codeforces (@roysarvesh)", href: PROFILE.codeforces, icon: ArrowUpRight },
    { label: "IJISIE ECC Paper (PDF)", href: PROFILE.researchPaperUrl, icon: FileText },
  ];

  return (
    <footer id="contact" className="border-t border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SpotlightCard accent="indigo" className="p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                CONTACT // DIRECT DISPATCH
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                Ready to engineer resilient agentic workflows &amp; data systems.
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                Open to full-time Software Engineering, Agentic AI, Data Engineering, and
                Celonis Process Mining roles. Reach out directly via email or inspect my
                verified profiles below.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <button
                id="footer-copy-email"
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#18181D] px-5 py-3 font-mono text-xs text-zinc-100 transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/10"
              >
                <Copy className="h-4 w-4 text-indigo-400" />
                <span>{PROFILE.email}</span>
              </button>

              <a
                id="footer-mailto-btn"
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-indigo-400"
              >
                <Mail className="h-4 w-4" />
                <span>Send Direct Email</span>
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-2.5 border-t border-white/[0.08] pt-6 sm:grid-cols-2 lg:grid-cols-3">
            {externalProfiles.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#09090B]/60 px-4 py-2.5 text-xs text-zinc-300 transition-colors hover:border-white/[0.16] hover:text-white"
                >
                  <span className="font-mono">{item.label}</span>
                  <Icon className="h-3.5 w-3.5 text-zinc-500 transition-colors group-hover:text-emerald-400" />
                </a>
              );
            })}
          </div>
        </SpotlightCard>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 font-mono text-xs text-zinc-500 sm:flex-row sm:items-center">
          <span>
            {PROFILE.name} · {PROFILE.location}
          </span>
          <span>Built with React, TypeScript, Tailwind CSS &amp; Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}

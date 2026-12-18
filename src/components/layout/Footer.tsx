import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";

interface FooterProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  onOpenContactModal: () => void;
}

export function Footer({ onCopyEmail, emailCopied, onOpenContactModal }: FooterProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#111217] py-20 text-white sm:py-28"
    >
      {/* Faint Oversized Background Monogram */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none font-serif text-[14rem] italic leading-none text-white/[0.03] sm:text-[22rem]"
      >
        {PROFILE.monogram}
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-5 text-center sm:px-8">
        <button
          type="button"
          onClick={onOpenContactModal}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="group relative flex flex-col items-center text-center focus:outline-none"
        >
          <span className="text-5xl font-light tracking-[-0.03em] text-white sm:text-7xl lg:text-[5.5rem] lg:leading-[1.02]">
            Let&apos;s build
          </span>
          <span className="font-serif text-5xl italic font-normal text-white sm:text-7xl lg:text-[5.5rem] lg:leading-[1.02]">
            something.
          </span>

          <span
            className={`mt-5 rounded-full border border-white/25 bg-white px-5 py-1.5 font-mono text-[11px] font-bold tracking-[0.16em] text-[#111217] transition-all duration-200 ${
              hovered ? "scale-105 opacity-100" : "opacity-90"
            }`}
          >
            MESSAGE ME →
          </span>
        </button>

        {/* Bottom Outlined Pill Row */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-5 py-2 font-mono text-xs font-semibold tracking-[0.14em] text-zinc-200 transition-colors hover:bg-white hover:text-[#111217]"
          >
            GITHUB
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-5 py-2 font-mono text-xs font-semibold tracking-[0.14em] text-zinc-200 transition-colors hover:bg-white hover:text-[#111217]"
          >
            LINKEDIN
          </a>
          <a
            href={PROFILE.googleSkillsUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-5 py-2 font-mono text-xs font-semibold tracking-[0.14em] text-zinc-200 transition-colors hover:bg-white hover:text-[#111217]"
          >
            GOOGLE SKILLS
          </a>
          <button
            id="footer-copy-email"
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-5 py-2 font-mono text-xs font-semibold tracking-[0.08em] text-emerald-300 transition-colors hover:bg-emerald-500/20"
          >
            {emailCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{emailCopied ? "COPIED" : PROFILE.email}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

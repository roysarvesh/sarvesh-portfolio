import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Copy, X } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

const REASONS = ["A project", "A friendly chat", "Employment", "Something else"] as const;
const URGENCY_LABELS = ["Whenever", "This month", "Sometime soon", "Priority", "ASAP"];

export function ContactModal({
  isOpen,
  onClose,
  onCopyEmail,
  emailCopied,
}: ContactModalProps) {
  const [name, setName] = useState("");
  const [reason, setReason] = useState<(typeof REASONS)[number]>("A project");
  const [urgency, setUrgency] = useState(2);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${reason}] Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name || "Not specified"}\nTopic: ${reason}\nTimeline: ${URGENCY_LABELS[urgency]}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#111217]/95 p-5 text-white backdrop-blur-xl sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#15171E] p-6 shadow-2xl sm:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact form"
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:bg-white hover:text-[#111217]"
            >
              <X className="h-4 w-4" />
            </button>

            <h2
              id="contact-modal-title"
              className="text-4xl font-light tracking-[-0.02em] text-white sm:text-5xl"
            >
              Let&apos;s <span className="font-serif italic font-normal">talk.</span>
            </h2>

            <form onSubmit={handleSubmit} className="mt-8 space-y-7">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400"
                >
                  FIRST THINGS FIRST — YOUR NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-base text-white placeholder:text-zinc-500 focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                  WHAT BRINGS YOU HERE?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {REASONS.map((item) => {
                    const active = reason === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setReason(item)}
                        className={`rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                          active
                            ? "border-white bg-white text-[#111217]"
                            : "border-white/15 bg-white/5 text-zinc-300 hover:border-white/35"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                  <label htmlFor="urgency-slider">TIMELINE — WHENEVER TO ASAP</label>
                  <span className="text-emerald-400">{URGENCY_LABELS[urgency]}</span>
                </div>
                <input
                  id="urgency-slider"
                  type="range"
                  min={0}
                  max={4}
                  value={urgency}
                  onChange={(e) => setUrgency(Number(e.target.value))}
                  className="mt-3 w-full accent-indigo-400"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400"
                >
                  TELL ME ABOUT IT
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about your AI, data pipeline, or product idea..."
                  className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-2 text-base text-white placeholder:text-zinc-500 focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-zinc-300 hover:border-white/35 hover:text-white"
                >
                  {emailCopied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 text-emerald-400" />}
                  <span>{emailCopied ? "Copied!" : PROFILE.email}</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#111217] transition-transform hover:scale-[1.02]"
                >
                  <span>Send it</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

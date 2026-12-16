import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import type { ExplorationMilestone } from "../../types/portfolio";

interface ExplorationHudProps {
  completed: ExplorationMilestone[];
}

const TOTAL = 6;

export function ExplorationHud({ completed }: ExplorationHudProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const count = Math.min(TOTAL, completed.length);
  const meter = "█".repeat(count) + "░".repeat(TOTAL - count);

  return (
    <div
      aria-label="Interactive exploration progress"
      className="fixed bottom-4 left-4 z-30 hidden max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-xl border border-white/[0.1] bg-[#121216]/90 px-3 py-2 font-mono text-[11px] text-zinc-300 shadow-xl backdrop-blur-md sm:inline-flex"
    >
      <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
      <span className="text-zinc-400">SYSTEMS EXPLORED:</span>
      <span className="text-emerald-300">{meter}</span>
      <span className="font-semibold text-zinc-100">
        {count}/{TOTAL}
      </span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Hide exploration meter"
        className="ml-0.5 rounded p-0.5 text-zinc-500 transition-colors hover:text-zinc-200"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
}

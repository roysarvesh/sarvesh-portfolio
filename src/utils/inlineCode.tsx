import type { ReactNode } from "react";

/** Renders inline `code` segments in prose strings as styled monospace spans. */
export function renderInlineCode(text: string): ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  if (parts.length === 1) return text;
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded border border-white/[0.08] bg-white/[0.05] px-1.5 py-0.5 font-mono text-[0.88em] text-zinc-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

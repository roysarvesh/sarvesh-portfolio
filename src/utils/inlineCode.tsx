import type { ReactNode } from "react";

/**
 * Renders prose strings containing inline `code` segments using semantic CSS tokens
 * so backgrounds and borders stay readable in both Light and Dark themes.
 */
export function renderWithInlineCode(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      const token = part.slice(1, -1);
      return (
        <code
          key={`${token}-${index}`}
          className="mx-0.5 inline-block rounded border border-[var(--code-border)] bg-[var(--code-bg)] px-1.5 py-0.5 font-mono text-[0.84em] font-medium text-[var(--code-text)] break-all sm:break-words"
        >
          {token}
        </code>
      );
    }
    return <span key={`text-${index}`}>{part}</span>;
  });
}

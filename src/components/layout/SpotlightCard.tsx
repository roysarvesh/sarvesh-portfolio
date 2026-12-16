import type { CSSProperties, MouseEvent, ReactNode } from "react";
import type { AccentTone } from "../../types/portfolio";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  accent?: AccentTone;
  onClick?: () => void;
  id?: string;
}

export function SpotlightCard({
  children,
  className = "",
  accent = "indigo",
  onClick,
  id,
}: SpotlightCardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  const spotlightColor =
    accent === "emerald"
      ? "rgba(16, 185, 129, 0.13)"
      : "rgba(99, 102, 241, 0.13)";

  const style = {
    "--spotlight-color": spotlightColor,
  } as CSSProperties;

  return (
    <div
      id={id}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      style={style}
      className={`spotlight-card overflow-hidden rounded-2xl ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

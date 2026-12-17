import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  accent?: "indigo" | "emerald" | "neutral";
  onClick?: () => void;
  asButton?: boolean;
  id?: string;
}

export function SpotlightCard({
  children,
  className = "",
  accent = "indigo",
  onClick,
  asButton = false,
  id,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  };

  const spotlightColor =
    accent === "emerald"
      ? "var(--spotlight-emerald)"
      : accent === "neutral"
        ? "var(--spotlight-neutral)"
        : "var(--spotlight-indigo)";

  const style: CSSProperties = {
    ["--spotlight-color" as string]: spotlightColor,
  };

  return (
    <motion.div
      id={id}
      ref={ref}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      role={asButton ? "button" : undefined}
      tabIndex={asButton ? 0 : undefined}
      onKeyDown={
        asButton && onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      style={style}
      className={`spotlight-card rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-cardLight dark:shadow-cardDark transition-colors duration-200 hover:border-[var(--border-strong)] ${
        asButton ? "cursor-pointer text-left" : ""
      } ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

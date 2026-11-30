import type { ReactNode } from "react";

/**
 * Infinite CSS marquee: content is duplicated once for a seamless loop.
 * Pauses on hover; animation is disabled under prefers-reduced-motion.
 */
export function Marquee({
  children,
  duration = 40,
  gap = 32,
  className = "",
}: {
  children: ReactNode;
  duration?: number;
  gap?: number;
  className?: string;
}) {
  return (
    <div className={`marquee relative overflow-hidden ${className}`}>
      <div className="marquee-track" style={{ animationDuration: `${duration}s`, gap: `${gap}px` }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

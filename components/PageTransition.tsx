"use client";

import { usePathname } from "next/navigation";
import { type ReactNode } from "react";

/**
 * Fades page content in on every route change.
 * Keyed by pathname so React remounts the subtree and replays the animation.
 * (Also plays once on first load — a subtle 0.35s fade under the hero stagger.)
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="animate-page-fade">
      {children}
    </div>
  );
}

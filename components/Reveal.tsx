"use client";

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Scroll reveal built on framer-motion: fades in and rises while entering
 * the viewport (once, -80px margin — matching the live-site behavior).
 * Sets data-visible when revealed so CSS accent-underline can trigger too.
 *
 * Accepts `delay` in ms (kept from the previous API).
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
  y = 30,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
  y?: number;
}) {
  const [shown, setShown] = useState(false);
  const common = {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, ease: EASE, delay: delay / 1000 },
    onViewportEnter: () => setShown(true),
    className: `reveal-el ${className}`,
    "data-visible": shown ? "true" : undefined,
  } as const;

  return as === "li" ? <motion.li {...common}>{children}</motion.li> : <motion.div {...common}>{children}</motion.div>;
}

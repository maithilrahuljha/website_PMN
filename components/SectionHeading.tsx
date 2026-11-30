"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { FADE_UP, STAGGER, VIEWPORT } from "@/lib/motion";

/** Gold-bordered uppercase pill above a section heading (live-site style). */
export function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.span
      variants={FADE_UP}
      className={`inline-block rounded-full border border-gold/40 px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-gold ${className}`}
    >
      {children}
    </motion.span>
  );
}

/**
 * Chip + heading (with an optional gold-gradient highlight word) + subtitle,
 * all revealed with the signature stagger + fade-up. `action` floats a
 * right-side element (e.g. a "View all" link) beside the heading.
 */
export function SectionHeading({
  chip,
  left,
  gold,
  sub,
  action,
  className = "",
}: {
  chip?: string;
  left: string;
  gold?: string;
  sub?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={STAGGER}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className={`mb-12 ${className}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 flex-1">
          {chip && <Chip>{chip}</Chip>}
          <motion.h2 variants={FADE_UP} className="mt-3 text-3xl font-black tracking-tight text-navy sm:text-4xl">
            {left} {gold && <span className="text-gold-gradient">{gold}</span>}
          </motion.h2>
          {sub && (
            <motion.p variants={FADE_UP} className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              {sub}
            </motion.p>
          )}
        </div>
        {action && <motion.div variants={FADE_UP}>{action}</motion.div>}
      </div>
    </motion.div>
  );
}

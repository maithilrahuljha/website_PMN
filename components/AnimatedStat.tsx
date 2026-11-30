"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

/** Parse "95%", "1000+", "4.9/5", "50,000+" into count-up parts. */
function parseValue(value: string): {
  target: number;
  prefix: string;
  suffix: string;
  decimals: number;
  grouped: boolean;
} | null {
  const m = value.match(/^([^\d-]*)(-?[\d.,]+)(.*)$/);
  if (!m) return null;
  const [, prefix, num, suffix] = m;
  const grouped = num.includes(",");
  const clean = num.replace(/,/g, "");
  const decimals = clean.includes(".") ? clean.split(".")[1].length : 0;
  const target = Number(clean);
  if (Number.isNaN(target)) return null;
  return { target, prefix, suffix, decimals, grouped };
}

/**
 * Stat number that springs up when scrolled into view — the live site's
 * spring-physics counter (stiffness 55, damping 16). SSR renders the final
 * value (good for no-JS/SEO); once the element enters the viewport the
 * spring rolls it up from 0 to the target.
 */
export function AnimatedStat({
  value,
  label,
  tone = "light",
  className = "",
}: {
  value: string;
  label: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const parsed = parseValue(value);

  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, {
    stiffness: 55,
    damping: 16,
    restDelta: parsed && parsed.decimals ? 0.01 : 0.5,
  });
  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);

  const format = (v: number): string => {
    if (!parsed) return value;
    let text = v.toFixed(parsed.decimals);
    if (parsed.grouped) {
      const [int, frac] = text.split(".");
      text = Number(int).toLocaleString("en-US") + (frac ? `.${frac}` : "");
    }
    return `${parsed.prefix}${text}${parsed.suffix}`;
  };

  // Begin the count-up the first time the stat enters the viewport.
  useEffect(() => {
    if (!inView || !parsed || startedRef.current) return;
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    startedRef.current = true;
    motionVal.set(parsed.target);
  }, [inView, parsed, motionVal]);

  useEffect(() => {
    if (!parsed) return;
    return spring.on("change", (v) => {
      if (startedRef.current) setDisplay(format(v));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spring, parsed]);

  const numCls = tone === "light" ? "text-gold" : "text-navy";
  const labelCls = tone === "light" ? "text-slate-300" : "text-slate-500";

  return (
    <div ref={ref} className={className}>
      <p className={`text-3xl font-black tabular-nums sm:text-4xl ${numCls}`} aria-label={value}>
        <span aria-hidden="true">{display}</span>
      </p>
      <p className={`mt-1 text-xs font-bold uppercase tracking-widest ${labelCls}`}>{label}</p>
    </div>
  );
}

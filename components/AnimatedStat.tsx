"use client";

import { useEffect, useRef, useState } from "react";

/** Parse "95%", "1000+", "4.9/5", "50,000+", "8+ Yrs" into count-up parts. */
function parseValue(value: string) {
  const match = /^([\d,]+(?:\.\d+)?)(.*)$/.exec(value);
  if (!match) return null;
  const raw = match[1];
  return {
    target: parseFloat(raw.replace(/,/g, "")),
    decimals: (raw.split(".")[1] ?? "").length,
    grouped: raw.includes(","),
    suffix: match[2],
  };
}

/**
 * Stat number that counts up when scrolled into view.
 * SSR renders the final value (good for no-JS); motion-aware users see the
 * count-up animation once the element enters the viewport.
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
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const parsed = parseValue(value);
    if (!el || !parsed) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setDisplay(`0${parsed.suffix}`);
        const start = performance.now();
        const duration = 1500;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const current = parsed.target * eased;
          let text = current.toFixed(parsed.decimals);
          if (parsed.grouped) {
            const [int, frac] = text.split(".");
            text = Number(int).toLocaleString("en-US") + (frac ? `.${frac}` : "");
          }
          setDisplay(t === 1 ? value : `${text}${parsed.suffix}`);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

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

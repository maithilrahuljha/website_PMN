"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll-reveal wrapper: fades/slides children into view once.
 * Respects prefers-reduced-motion and degrades to visible without JS/IO.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      // Ancient browsers: reveal immediately via direct class add (no setState in effect).
      el.classList.add("is-visible");
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // CSS media query already forces .reveal visible; nothing to do.
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = `reveal ${visible ? "is-visible" : ""} ${className}`;
  const style = { transitionDelay: `${delay}ms` };

  if (as === "li") {
    return (
      <li ref={ref as React.Ref<HTMLLIElement>} className={cls} style={style}>
        {children}
      </li>
    );
  }
  return (
    <div ref={ref} className={cls} style={style}>
      {children}
    </div>
  );
}

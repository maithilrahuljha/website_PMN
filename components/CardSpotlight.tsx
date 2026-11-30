"use client";

import { useState, type HTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

/**
 * Mouse-tracked radial spotlight over a card — a signature effect from the
 * live site (ported without the three.js particle layer to keep the bundle
 * light). The tinted layer sits between the card background and its content
 * (z:-1 inside an isolated stacking context), so layouts pass through
 * untouched. A subtle animated gold dot texture lives inside the spotlight.
 */
export function CardSpotlight({
  children,
  radius = 350,
  color = "rgba(232,184,75,0.16)",
  className = "",
  ...props
}: {
  children: ReactNode;
  radius?: number;
  color?: string;
  className?: string;
} & HTMLAttributes<HTMLDivElement>) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [hover, setHover] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - r.left);
    mouseY.set(e.clientY - r.top);
  };

  const mask = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, white, transparent 80%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`group/spotlight relative isolate overflow-hidden ${className}`}
      {...props}
    >
      <motion.div
        aria-hidden
        className={`pointer-events-none absolute -inset-px z-[-1] transition-opacity duration-300 ${
          hover ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundColor: color,
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      >
        <div className="spotlight-dots absolute inset-0" />
      </motion.div>
      {children}
    </div>
  );
}

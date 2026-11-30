"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Page transitions — every route change fades the new page in and slides it
 * up 20px (re-animates on navigation because templates re-mount per route).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

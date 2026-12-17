"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Single, calm entrance for the hero copy (hierarchy: headline first). */
export function HeroIntro({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

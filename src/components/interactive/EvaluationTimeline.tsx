"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { evaluationSteps } from "@/content/clinical";

/**
 * Vertical timeline whose line fills as the reader scrolls through it.
 * Purpose: reduce uncertainty by showing the visit as a calm, finite sequence.
 */
export function EvaluationTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={ref} className="relative space-y-2">
      <span aria-hidden="true" className="absolute inset-y-3 start-[1.375rem] w-[2px] bg-line" />
      <motion.span
        aria-hidden="true"
        className="absolute inset-y-3 start-[1.375rem] w-[2px] origin-top bg-accent"
        style={{ scaleY: reduce ? 1 : scaleY }}
      />
      {evaluationSteps.map((s, i) => (
        <motion.li
          key={s.title}
          className="relative grid grid-cols-[2.75rem_1fr] gap-5 py-4"
          initial={reduce ? false : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="relative z-[1] inline-flex size-11 items-center justify-center rounded-full border-2 border-accent bg-bg font-display text-[1.15rem] font-bold text-accent">
            {i + 1}
          </span>
          <div className="pt-1.5">
            <h3 className="text-[1.3rem] sm:text-[1.45rem]">{s.title}</h3>
            <p className="mt-1.5 max-w-[60ch] text-ink-soft">{s.body}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { facts } from "@/content/clinical";
import { EvidenceBadge } from "@/components/ui/EvidenceBadge";
import { SourceRefs } from "@/components/ui/SourceRefs";

/**
 * Curiosity-first facts: the question is shown, the answer is revealed on demand.
 * Two staggered editorial columns on desktop (not a card grid).
 */
export function DidYouKnow() {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const toggle = (id: string) =>
    setOpen((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <ol className="grid gap-x-12 md:grid-cols-2 md:pb-14">
      {facts.map((f, i) => {
        const isOpen = open.has(f.id);
        return (
          <li key={f.id} className={`border-t border-line py-7 ${i % 2 === 1 ? "md:translate-y-14" : ""}`}>
            <h3 className="text-[1.5rem] leading-snug sm:text-[1.75rem]">
              <button
                type="button"
                onClick={() => toggle(f.id)}
                aria-expanded={isOpen}
                aria-controls={`fact-${f.id}`}
                className="group flex w-full items-start justify-between gap-5 text-start"
              >
                <span>{f.q}</span>
                <span
                  className={`mt-1 inline-flex size-11 shrink-0 items-center justify-center rounded-full border-2 transition-[transform,background-color,border-color,color] duration-300 ${
                    isOpen
                      ? "rotate-45 border-accent bg-accent text-accent-ink"
                      : "border-accent/50 text-accent group-hover:border-accent"
                  }`}
                  aria-hidden="true"
                >
                  <Plus size={22} weight="bold" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`fact-${f.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="space-y-3 pt-4 text-ink-soft">
                    <EvidenceBadge kind={f.kind} />
                    {f.a.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    <p className="border-s-[3px] border-sage ps-4 text-ink">
                      <strong>איך הערכה מקצועית עוזרת: </strong>
                      {f.helps}
                    </p>
                    <SourceRefs ids={f.sources} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}

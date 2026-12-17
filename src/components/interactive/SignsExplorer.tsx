"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { signs, type Sign } from "@/content/clinical";
import { Icon } from "@/components/ui/Icon";
import { SourceRefs } from "@/components/ui/SourceRefs";

/**
 * Master-detail explorer of everyday situations.
 * Desktop: list + sticky detail panel. Mobile: the same buttons expand inline.
 * Motion = state transition only (the explanation changes).
 */
export function SignsExplorer() {
  const [active, setActive] = useState<string>(signs[0].id);
  const current = signs.find((s) => s.id === active)!;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
      <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" aria-label="מצבים מחיי היומיום">
        {signs.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id} className="contents">
              <div>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`sign-panel-${s.id}`}
                  onClick={() => setActive(s.id)}
                  className={`group flex min-h-[4rem] w-full items-center gap-3.5 rounded-[var(--radius-panel)] border px-4 py-3 text-start text-[1.05rem] font-semibold transition-[background-color,border-color,color,transform] duration-300 active:scale-[0.99] ${
                    on
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-line bg-surface text-ink hover:border-accent/60"
                  }`}
                >
                  <span
                    className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full ${
                      on ? "bg-accent-ink/15" : "bg-sage-tint text-sage-deep"
                    }`}
                  >
                    <Icon name={s.icon} size={22} />
                  </span>
                  <span className="flex-1">{s.title}</span>
                  <CaretDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform lg:hidden ${on ? "rotate-180" : ""}`}
                  />
                </button>
                {/* Mobile inline panel */}
                <div className="lg:hidden">
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        key={s.id}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <Detail sign={s} idSuffix="m" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Desktop sticky panel */}
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <Detail sign={current} idSuffix="d" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Detail({ sign, idSuffix }: { sign: Sign; idSuffix: string }) {
  return (
    <div
      id={idSuffix === "m" ? `sign-panel-${sign.id}` : undefined}
      role="region"
      aria-label={sign.title}
      aria-live={idSuffix === "d" ? "polite" : undefined}
      className="mt-2 rounded-[var(--radius-panel)] border border-line bg-surface p-6 sm:p-8 lg:mt-0"
    >
      <blockquote className="font-display text-[1.45rem] leading-snug text-ink sm:text-[1.7rem]">
        ״{sign.quote}״
      </blockquote>
      <h3 className="mt-6 text-[1.2rem] font-bold" style={{ fontFamily: "var(--font-sans)" }}>
        למה זה יכול להיות קשור לבליעה?
      </h3>
      <p className="mt-2 text-ink-soft">{sign.explain}</p>
      <div className="mt-5 rounded-xl bg-sage-tint px-5 py-4">
        <p className="font-bold text-sage-deep">מתי כדאי לברר?</p>
        <p className="mt-1 text-ink">{sign.check}</p>
      </div>
      <SourceRefs ids={sign.sources} className="mt-5" />
    </div>
  );
}

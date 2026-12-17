"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { scenarios } from "@/content/clinical";

const parts = [
  { key: "noticed", title: "מה המשפחה שמה לב" },
  { key: "questions", title: "שאלות שעולות" },
  { key: "assessment", title: "מה בודקים בהערכה" },
] as const;

/** Accessible tabs (roving focus, arrow keys work in RTL). */
export function Scenarios() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = scenarios[active];

  const onKey = (e: KeyboardEvent) => {
    let n = active;
    // RTL: ArrowLeft moves forward
    if (e.key === "ArrowLeft") n = (active + 1) % scenarios.length;
    else if (e.key === "ArrowRight") n = (active - 1 + scenarios.length) % scenarios.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = scenarios.length - 1;
    else return;
    e.preventDefault();
    setActive(n);
    tabs.current[n]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="תרחישים להמחשה"
        onKeyDown={onKey}
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {scenarios.map((sc, i) => (
          <button
            key={sc.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`tab-${sc.id}`}
            aria-selected={i === active}
            aria-controls={`tabpanel-${sc.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`min-h-[3rem] shrink-0 whitespace-nowrap rounded-full border px-5 text-[1rem] font-semibold transition-colors ${
              i === active ? "border-ink bg-ink text-bg" : "border-line bg-surface hover:border-ink/50"
            }`}
          >
            {sc.tab}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={s.id}
          role="tabpanel"
          id={`tabpanel-${s.id}`}
          aria-labelledby={`tab-${s.id}`}
          tabIndex={0}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <h3 className="max-w-[30ch] text-[1.8rem] sm:text-[2.2rem]">{s.title}</h3>
          <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {parts.map((p) => (
              <div key={p.key} className="border-t-2 border-sage pt-5">
                <h4 className="text-[1.15rem] font-bold" style={{ fontFamily: "var(--font-sans)" }}>
                  {p.title}
                </h4>
                <ul className="mt-3 space-y-2.5 text-ink-soft">
                  {s[p.key].map((line) => (
                    <li key={line} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-sage" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-[var(--radius-panel)] bg-accent-tint px-6 py-5 sm:px-8">
            <p className="font-bold text-accent">איך ההערכה עוזרת להחליט</p>
            <p className="mt-1 text-ink">{s.decisions}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

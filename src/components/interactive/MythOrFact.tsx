"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowCounterClockwise, ArrowLeft, CheckCircle, XCircle } from "@phosphor-icons/react";
import { myths } from "@/content/clinical";
import { SourceRefs } from "@/components/ui/SourceRefs";
import { buttonClass } from "@/components/ui/Button";
import { track } from "@/lib/track";

type Guess = "myth" | "fact";

/**
 * Card-deck quiz. Purpose: engagement + correcting misconceptions.
 * The score is about knowledge of the statements only, never about health.
 */
export function MythOrFact() {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState<Guess | null>(null);
  const [correct, setCorrect] = useState(0);
  const done = index >= myths.length;
  const item = myths[Math.min(index, myths.length - 1)];

  const answer = (g: Guess) => {
    if (guess) return;
    setGuess(g);
    if (g === item.truth) setCorrect((c) => c + 1);
  };

  const next = () => {
    setGuess(null);
    const n = index + 1;
    setIndex(n);
    if (n >= myths.length) track("myth_quiz_completed");
  };

  const restart = () => {
    setIndex(0);
    setGuess(null);
    setCorrect(0);
  };

  return (
    <div className="relative mx-auto max-w-[46rem]">
      {/* Deck edges: show there are more cards */}
      {!done && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 -bottom-3 top-3 rounded-[var(--radius-panel)] border border-line bg-cream" />
      )}
      {!done && index < myths.length - 1 && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-12 -bottom-6 top-6 -z-[1] rounded-[var(--radius-panel)] border border-line bg-sage-tint" />
      )}

      <AnimatePresence mode="wait" initial={false}>
        {!done ? (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -60, rotate: 3 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-[var(--radius-panel)] border border-line bg-surface p-7 sm:p-10"
          >
            <p className="text-[0.95rem] font-semibold text-ink-soft" aria-live="polite">
              היגד {index + 1} מתוך {myths.length}
            </p>
            <p className="mt-4 font-display text-[1.6rem] leading-snug sm:text-[2rem]">״{item.statement}״</p>

            <div className="mt-8 grid grid-cols-2 gap-3" role="group" aria-label="מה דעתכם?">
              {(["myth", "fact"] as Guess[]).map((g) => {
                const label = g === "myth" ? "מיתוס" : "עובדה";
                const chosen = guess === g;
                const isRight = guess && item.truth === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => answer(g)}
                    disabled={!!guess}
                    aria-pressed={chosen}
                    className={`min-h-[3.5rem] rounded-full border-2 text-[1.15rem] font-bold transition-[background-color,border-color,color,transform] duration-300 active:scale-[0.98] disabled:cursor-default ${
                      !guess
                        ? "border-accent text-accent hover:bg-accent-tint"
                        : isRight
                          ? "border-accent bg-accent text-accent-ink"
                          : chosen
                            ? "border-alert text-alert"
                            : "border-line text-ink-soft"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence>
              {guess && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-7" role="status">
                    <p className={`flex items-center gap-2 text-[1.15rem] font-bold ${guess === item.truth ? "text-accent" : "text-alert"}`}>
                      {guess === item.truth ? (
                        <CheckCircle size={26} weight="fill" aria-hidden="true" />
                      ) : (
                        <XCircle size={26} weight="fill" aria-hidden="true" />
                      )}
                      {guess === item.truth ? "נכון." : "לא בדיוק."} זה{" "}
                      {item.truth === "myth" ? "מיתוס" : "עובדה"}.
                    </p>
                    <p className="mt-2 text-ink-soft">{item.explain}</p>
                    <SourceRefs ids={item.sources} className="mt-3" />
                    <button type="button" onClick={next} className={buttonClass("primary", "mt-6")}>
                      {index < myths.length - 1 ? "להיגד הבא" : "לסיכום"}
                      <ArrowLeft size={20} aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[var(--radius-panel)] border border-line bg-surface p-8 text-center sm:p-12"
            role="status"
          >
            <p className="font-display text-[2rem]">
              זיהיתם נכון {correct} מתוך {myths.length} היגדים
            </p>
            <p className="mx-auto mt-3 max-w-[48ch] text-ink-soft">
              רבות מהתפיסות על בליעה נשמעות הגיוניות, ובכל זאת אינן מדויקות. אם אחד ההיגדים הפתיע אתכם, זו בדיוק
              שאלה טובה לשאול בהערכה.
            </p>
            <button type="button" onClick={restart} className={buttonClass("secondary", "mt-7")}>
              <ArrowCounterClockwise size={20} aria-hidden="true" />
              לשחק שוב
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

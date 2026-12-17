"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useRef, useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowCounterClockwise,
  LockSimple,
  Printer,
  Siren,
} from "@phosphor-icons/react";
import {
  conditionItems,
  frequencyOptions,
  historyItems,
  questions,
  redFlagGuidance,
  redFlags,
  type Frequency,
} from "@/content/questionnaire";
import { buttonClass } from "@/components/ui/Button";
import { emergency } from "@/content/site";
import { track } from "@/lib/track";

type Who = "self" | "relative";
type Step =
  | { kind: "who" }
  | { kind: "flags" }
  | { kind: "q"; i: number }
  | { kind: "history" }
  | { kind: "result" };

const levelOrder = { emergency: 3, urgent: 2, doctor: 1 } as const;

/**
 * Awareness questionnaire. Everything stays in component state:
 * no storage, no network, no analytics of answers (only a "completed" count).
 */
export function Questionnaire() {
  const [step, setStep] = useState<Step>({ kind: "who" });
  const [who, setWho] = useState<Who | null>(null);
  const [flags, setFlags] = useState<Set<string>>(new Set());
  const [answers, setAnswers] = useState<Record<string, Frequency>>({});
  const [history, setHistory] = useState<Set<string>>(new Set());
  const [conditions, setConditions] = useState<Set<string>>(new Set());
  const headingRef = useRef<HTMLHeadingElement>(null);
  const prevStep = useRef<Step>(step);

  // Move focus to the new step's heading (screen readers & keyboard users),
  // only when the step actually changed (not on mount).
  useEffect(() => {
    if (prevStep.current === step) return;
    prevStep.current = step;
    headingRef.current?.focus({ preventScroll: false });
  }, [step]);

  const topFlag = useMemo(() => {
    const chosen = redFlags.filter((f) => flags.has(f.id));
    if (!chosen.length) return null;
    return chosen.sort((a, b) => levelOrder[b.level] - levelOrder[a.level])[0].level;
  }, [flags]);

  const totalSteps = 2 + questions.length + 1; // who, flags, questions, history
  const stepNumber =
    step.kind === "who" ? 1 : step.kind === "flags" ? 2 : step.kind === "q" ? 3 + step.i : step.kind === "history" ? totalSteps : totalSteps;

  const toggleIn = (set: Set<string>, id: string, setter: (s: Set<string>) => void) => {
    const n = new Set(set);
    if (n.has(id)) n.delete(id);
    else n.add(id);
    setter(n);
  };

  const restart = () => {
    setStep({ kind: "who" });
    setWho(null);
    setFlags(new Set());
    setAnswers({});
    setHistory(new Set());
    setConditions(new Set());
  };

  return (
    <div className="mx-auto max-w-[48rem]">
      {step.kind !== "result" && (
        <div className="no-print mb-6 flex items-center justify-between gap-4 text-[0.95rem] text-ink-soft">
          <p className="inline-flex items-center gap-2">
            <LockSimple size={18} aria-hidden="true" />
            התשובות נשארות במכשיר שלכם בלבד, ולא נשמרות או נשלחות.
          </p>
          <p aria-live="polite" className="shrink-0 font-semibold">
            {stepNumber}/{totalSteps}
          </p>
        </div>
      )}
      {step.kind !== "result" && (
        <div className="no-print mb-8 h-1.5 w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
          <motion.div
            className="h-full origin-right rounded-full bg-accent"
            animate={{ scaleX: stepNumber / totalSteps }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step.kind === "q" ? `q${step.i}` : step.kind}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {step.kind === "who" && (
            <fieldset>
              <legend className="contents">
                <h3 ref={headingRef} tabIndex={-1} className="text-[1.8rem] outline-none sm:text-[2.1rem]">
                  עבור מי אתם ממלאים את השאלון?
                </h3>
              </legend>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { v: "self" as Who, label: "עבורי", sub: "אני מרגיש/ה שמשהו השתנה" },
                  { v: "relative" as Who, label: "עבור בן או בת משפחה", sub: "או אדם שאני מטפל/ת בו" },
                ].map((o) => (
                  <button
                    key={o.v}
                    type="button"
                    onClick={() => {
                      setWho(o.v);
                      setStep({ kind: "flags" });
                    }}
                    className="min-h-[5.5rem] rounded-[var(--radius-panel)] border-2 border-line bg-surface px-6 py-4 text-start transition-[border-color,transform] hover:border-accent active:scale-[0.99]"
                  >
                    <span className="block text-[1.25rem] font-bold">{o.label}</span>
                    <span className="block text-ink-soft">{o.sub}</span>
                  </button>
                ))}
              </div>
              <p className="mt-6 text-[0.95rem] text-ink-soft">
                השאלון נועד להעלאת מודעות בלבד. הוא אינו כלי אבחוני, אינו מחליף הערכה מקצועית, ואינו כולל שום
                בדיקה של אכילה או שתייה.
              </p>
            </fieldset>
          )}

          {step.kind === "flags" && (
            <div>
              <h3 ref={headingRef} tabIndex={-1} className="text-[1.8rem] outline-none sm:text-[2.1rem]">
                לפני הכול: האם קורה עכשיו, או קרה בימים האחרונים, אחד מהבאים?
              </h3>
              <p className="mt-2 text-ink-soft">אפשר לסמן יותר מאחד. אם אף אחד לא מתאים, המשיכו.</p>
              <div className="mt-6 space-y-2.5">
                {redFlags.map((f) => (
                  <CheckRow
                    key={f.id}
                    label={f.label}
                    checked={flags.has(f.id)}
                    onChange={() => toggleIn(flags, f.id, setFlags)}
                    tone="alert"
                  />
                ))}
              </div>

              <AnimatePresence>
                {topFlag && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <UrgentBox level={topFlag} />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => setStep({ kind: "q", i: 0 })} className={buttonClass("primary")}>
                  {flags.size ? "להמשך השאלון" : "אף אחד מאלה, להמשך"}
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <BackButton onClick={() => setStep({ kind: "who" })} />
              </div>
            </div>
          )}

          {step.kind === "q" && (
            <QuestionStep
              key={step.i}
              index={step.i}
              headingRef={headingRef}
              value={answers[questions[step.i].id]}
              onAnswer={(v) => {
                setAnswers((a) => ({ ...a, [questions[step.i].id]: v }));
                setStep(step.i < questions.length - 1 ? { kind: "q", i: step.i + 1 } : { kind: "history" });
              }}
              onBack={() => setStep(step.i === 0 ? { kind: "flags" } : { kind: "q", i: step.i - 1 })}
            />
          )}

          {step.kind === "history" && (
            <div>
              <h3 ref={headingRef} tabIndex={-1} className="text-[1.8rem] outline-none sm:text-[2.1rem]">
                ועוד כמה פרטי רקע
              </h3>
              <p className="mt-2 text-ink-soft">סמנו את מה שמתאים. אפשר גם לא לסמן כלום.</p>

              <fieldset className="mt-6">
                <legend className="mb-3 font-bold">בשנה האחרונה</legend>
                <div className="space-y-2.5">
                  {historyItems.map((h) => (
                    <CheckRow key={h.id} label={h.label} checked={history.has(h.id)} onChange={() => toggleIn(history, h.id, setHistory)} />
                  ))}
                </div>
              </fieldset>

              <fieldset className="mt-7">
                <legend className="mb-3 font-bold">מצבים רפואיים קיימים</legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {conditionItems.map((c) => (
                    <CheckRow key={c.id} label={c.label} checked={conditions.has(c.id)} onChange={() => toggleIn(conditions, c.id, setConditions)} />
                  ))}
                </div>
              </fieldset>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setStep({ kind: "result" });
                    track("questionnaire_completed");
                  }}
                  className={buttonClass("primary")}
                >
                  לסיכום
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <BackButton onClick={() => setStep({ kind: "q", i: questions.length - 1 })} />
              </div>
            </div>
          )}

          {step.kind === "result" && (
            <Result
              headingRef={headingRef}
              who={who ?? "self"}
              answers={answers}
              history={history}
              conditions={conditions}
              topFlag={topFlag}
              onRestart={restart}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function QuestionStep({
  index,
  value,
  onAnswer,
  onBack,
  headingRef,
}: {
  index: number;
  value?: Frequency;
  onAnswer: (v: Frequency) => void;
  onBack: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const q = questions[index];
  return (
    <fieldset>
      <legend className="contents">
        <p className="text-[0.95rem] font-semibold text-sage-deep">
          שאלה {index + 1} מתוך {questions.length}
        </p>
        <h3 ref={headingRef} tabIndex={-1} className="mt-1 text-[1.8rem] leading-snug outline-none sm:text-[2.1rem]">
          {q.text}
        </h3>
      </legend>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {frequencyOptions.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onAnswer(o.value)}
            className={`min-h-[3.75rem] rounded-full border-2 px-4 text-[1.1rem] font-bold transition-[background-color,border-color,color,transform] active:scale-[0.98] ${
              value === o.value
                ? "border-accent bg-accent text-accent-ink"
                : "border-line bg-surface hover:border-accent"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
      <div className="mt-7">
        <BackButton onClick={onBack} />
      </div>
    </fieldset>
  );
}

function Result({
  who,
  answers,
  history,
  conditions,
  topFlag,
  onRestart,
  headingRef,
}: {
  who: Who;
  answers: Record<string, Frequency>;
  history: Set<string>;
  conditions: Set<string>;
  topFlag: "emergency" | "urgent" | "doctor" | null;
  onRestart: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const reported = questions.filter((q) => answers[q.id] === "sometimes" || answers[q.id] === "often");
  const unsure = questions.filter((q) => answers[q.id] === "unknown");
  const often = reported.some((q) => answers[q.id] === "often");
  const priority =
    reported.some((q) => q.priority) || historyItems.some((h) => h.priority && history.has(h.id));
  const histChosen = historyItems.filter((h) => history.has(h.id));
  const condChosen = conditionItems.filter((c) => conditions.has(c.id));

  const level: "soon" | "discuss" | "none" =
    priority || often || reported.length >= 3 ? "soon" : reported.length || histChosen.length ? "discuss" : "none";

  const rel = who === "relative";
  const heading = {
    soon: "מומלץ לפנות לבירור מקצועי בהקדם",
    discuss: "כדאי לשתף אשת מקצוע במה ששמתם לב אליו",
    none: "לא דווחו סימנים בשאלון",
  }[level];

  const intro = {
    soon: `לפי מה שתיארתם, ${rel ? "אצל בן או בת המשפחה" : "אצלכם"} קיימים סימנים שמצדיקים בירור מקצועי של הבליעה. אין זו אבחנה: רק הערכה יכולה להבהיר מה עומד מאחוריהם ומה כדאי לעשות.`,
    discuss: `תיארתם סימן אחד או שניים שכדאי להתייחס אליהם. סימן בודד אינו מעיד בהכרח על קושי בבליעה, אבל אם הוא חוזר או מדאיג, כדאי לשתף רופא/ת משפחה או קלינאית תקשורת.`,
    none: `זה סימן טוב, אבל חשוב לדעת: היעדר סימנים בשאלון אינו שולל קושי בבליעה. חלק מהקשיים, כמו אספירציה שקטה, אינם נראים מבחוץ. אם יש לכם דאגה, אפשר תמיד להתייעץ.`,
  }[level];

  return (
    <div>
      {topFlag && <UrgentBox level={topFlag} />}

      <p className="print-only mb-4 text-sm">סיכום שאלון מודעות לקשיי בליעה. אינו אבחנה רפואית.</p>
      <h3 ref={headingRef} tabIndex={-1} className="mt-2 text-[1.9rem] outline-none sm:text-[2.3rem]">
        {heading}
      </h3>
      <p className="mt-3 text-[1.1rem] text-ink-soft">{intro}</p>

      {(reported.length > 0 || histChosen.length > 0) && (
        <div className="mt-8">
          <h4 className="text-[1.25rem] font-bold" style={{ fontFamily: "var(--font-sans)" }}>
            הסימנים שציינתם
          </h4>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {reported.map((q) => (
              <li key={q.id} className="rounded-[var(--radius-panel)] border border-line bg-surface p-5">
                <p className="font-bold">
                  {q.summary}{" "}
                  <span className="font-semibold text-sage-deep">
                    ({answers[q.id] === "often" ? "לעיתים קרובות" : "לפעמים"})
                  </span>
                </p>
                <p className="mt-1 text-[0.98rem] text-ink-soft">{q.why}</p>
              </li>
            ))}
            {histChosen.map((h) => (
              <li key={h.id} className="rounded-[var(--radius-panel)] border border-line bg-surface p-5">
                <p className="font-bold">{h.label}</p>
                <p className="mt-1 text-[0.98rem] text-ink-soft">
                  {h.id === "weight"
                    ? "ירידה לא מוסברת במשקל מחייבת בירור רפואי. הבליעה היא אחד הדברים שכדאי לבדוק."
                    : h.id === "pneumonia"
                      ? "דלקות ריאה הן סיבה טובה לשאול גם על הבליעה, לצד גורמים נוספים כמו היגיינת הפה."
                      : "אחרי אשפוז ממושך הבליעה עשויה להשתנות, למשל בעקבות חולשה כללית."}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {condChosen.length > 0 && (
        <p className="mt-6 rounded-[var(--radius-panel)] bg-sage-tint px-6 py-5">
          ציינתם: {condChosen.map((c) => c.label).join(", ")}. במצבים אלה קשיי בליעה שכיחים יותר, ולפעמים הם לא
          מורגשים. גם כשאין סימנים בולטים, אפשר להתייעץ על מעקב מתאים.
        </p>
      )}

      {unsure.length > 0 && (
        <p className="mt-6 text-ink-soft">
          על {unsure.length === 1 ? "שאלה אחת" : `${unsure.length} שאלות`} עניתם ״לא בטוח/ה״. בארוחות הקרובות
          אפשר פשוט לשים לב, בלי לבצע שום בדיקה: האם יש שיעול, איך נשמע הקול אחרי שתייה וכמה זמן נמשכת הארוחה.
        </p>
      )}

      <div className="mt-8 rounded-[var(--radius-panel)] border border-line bg-cream p-6">
        <p className="font-bold">חשוב לדעת</p>
        <ul className="mt-2 list-disc space-y-1 ps-5 text-[0.98rem] text-ink-soft">
          <li>השאלון אינו כלי אבחוני מתוקף ואינו מחליף הערכה קלינית או ייעוץ רפואי.</li>
          <li>אין לבצע בבית ״מבחני בליעה״ עם אוכל או שתייה בעקבות השאלון.</li>
          <li>
            בכל מצב של חנק או קושי בנשימה התקשרו ל{emergency.service}: {emergency.number}.
          </li>
        </ul>
      </div>

      <div className="no-print mt-8 flex flex-wrap items-center gap-3">
        <Link href={`/contact?reason=${rel ? "concern" : "question"}`} className={buttonClass("primary")}>
          לתיאום הערכה בבית
        </Link>
        <button type="button" onClick={() => window.print()} className={buttonClass("secondary")}>
          <Printer size={20} aria-hidden="true" />
          הדפסת הסיכום לרופא/ה
        </button>
        <button type="button" onClick={onRestart} className={buttonClass("quiet", "px-2")}>
          <ArrowCounterClockwise size={20} aria-hidden="true" />
          מילוי מחדש
        </button>
      </div>
      <p className="no-print mt-4 text-[0.9rem] text-ink-soft">
        המעבר לטופס יצירת הקשר אינו מעביר את תשובות השאלון.
      </p>
    </div>
  );
}

function UrgentBox({ level }: { level: "emergency" | "urgent" | "doctor" }) {
  const g = redFlagGuidance[level];
  return (
    <div role="alert" className="mt-6 rounded-[var(--radius-panel)] border-2 border-alert bg-alert-tint p-6">
      <p className="flex items-center gap-2.5 text-[1.25rem] font-bold text-alert">
        <Siren size={26} weight="fill" aria-hidden="true" />
        {g.title}
      </p>
      <p className="mt-2 text-ink">{g.body}</p>
      {level === "emergency" && (
        <a
          href={`tel:${emergency.number}`}
          className="mt-4 inline-flex min-h-[3.25rem] items-center gap-2 rounded-full bg-alert px-7 text-[1.1rem] font-bold text-bg"
        >
          חיוג ל-{emergency.number}
        </a>
      )}
    </div>
  );
}

function CheckRow({
  label,
  checked,
  onChange,
  tone = "accent",
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  tone?: "accent" | "alert";
}) {
  return (
    <label
      className={`flex min-h-[3.5rem] cursor-pointer items-center gap-4 rounded-[var(--radius-panel)] border-2 bg-surface px-5 py-3 transition-colors ${
        checked ? (tone === "alert" ? "border-alert" : "border-accent") : "border-line hover:border-ink/30"
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className={`size-6 shrink-0 ${tone === "alert" ? "accent-[var(--alert)]" : "accent-[var(--accent)]"}`}
      />
      <span className="text-[1.05rem]">{label}</span>
    </label>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={buttonClass("quiet", "px-2")}>
      <ArrowRight size={20} aria-hidden="true" />
      חזרה
    </button>
  );
}

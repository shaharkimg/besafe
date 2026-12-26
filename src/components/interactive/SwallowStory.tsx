"use client";

import { motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState } from "react";
import { ArrowCounterClockwise } from "@phosphor-icons/react";
import { SourceRefs } from "@/components/ui/SourceRefs";

/**
 * Scroll-driven, schematic mid-sagittal illustration of the swallow.
 * Purpose (storytelling): each scroll step changes ONE physiological idea,
 * so a lay reader can follow the sequence and then see what goes wrong.
 *
 * Accuracy notes (for clinical review):
 * - Schematic, not to scale. Larynx/trachea anterior, oesophagus posterior.
 * - Pharyngeal stage shows: velum elevation, tongue-base retraction,
 *   hyolaryngeal elevation, epiglottic inversion, vocal fold closure,
 *   swallow apnoea, UES opening.
 * - Penetration = material in the laryngeal vestibule ABOVE the vocal folds;
 *   aspiration = BELOW the vocal folds (Rosenbek et al., 1996).
 */

type Pt = [number, number];

type Stage = {
  id: string;
  title: string;
  body: string[];
  tongue: "rest" | "transit" | "pharyngeal";
  velum: "rest" | "up";
  larynxUp: boolean;
  epiglottis: "rest" | "closed" | "partial";
  folds: "open" | "closed";
  ues: boolean;
  breathing: "on" | "off";
  bolus: Pt[];
  bolusOpacity?: number[];
  particle?: Pt[];
  cough?: boolean;
  silent?: boolean;
  tone: "normal" | "issue";
};

const STAGES: Stage[] = [
  {
    id: "oral-prep",
    title: "הכנה בפה",
    body: [
      "הכול מתחיל בפה. השיניים לועסות, הרוק מרכך, והלשון אוספת את המזון ל״כדור״ אחד רך שמוכן לבליעה.",
      "בשלב הזה הנשימה ממשיכה כרגיל דרך האף. זה החלק שבו יש לנו הכי הרבה שליטה רצונית.",
    ],
    tongue: "rest",
    velum: "rest",
    larynxUp: false,
    epiglottis: "rest",
    folds: "open",
    ues: false,
    breathing: "on",
    bolus: [
      [214, 230],
      [210, 231],
      [216, 229],
      [212, 230],
    ],
    tone: "normal",
  },
  {
    id: "oral-transit",
    title: "הלשון דוחפת לאחור",
    body: [
      "קצה הלשון נצמד לחך ו״מגלגל״ את כדור המזון לאחור, אל עבר הגרון.",
      "כשהמזון מגיע לאזור הזה, מופעל רפלקס הבליעה. מכאן והלאה הכול קורה אוטומטית ומהר מאוד.",
    ],
    tongue: "transit",
    velum: "rest",
    larynxUp: false,
    epiglottis: "rest",
    folds: "open",
    ues: false,
    breathing: "on",
    bolus: [
      [212, 230],
      [258, 232],
      [292, 246],
      [306, 266],
    ],
    tone: "normal",
  },
  {
    id: "protection",
    title: "דרכי הנשימה נסגרות",
    body: [
      "בתוך שבריר שנייה: החך הרך מתרומם וחוסם את האף, הגרון עולה ונע קדימה, מכסה הגרון (האפיגלוטיס) מתקפל מעל הכניסה לקנה, ומיתרי הקול נסגרים.",
      "הנשימה נעצרת לרגע, והמזון מחליק מאחורי דרכי הנשימה, לא לתוכן.",
    ],
    tongue: "pharyngeal",
    velum: "up",
    larynxUp: true,
    epiglottis: "closed",
    folds: "closed",
    ues: false,
    breathing: "off",
    bolus: [
      [306, 266],
      [334, 300],
      [338, 360],
      [340, 430],
      [340, 468],
    ],
    tone: "normal",
  },
  {
    id: "esophagus",
    title: "המעבר לוושט",
    body: [
      "השריר בכניסה לוושט נפתח, והמזון ממשיך בדרכו אל הקיבה.",
      "מיד אחר כך הכול חוזר למקום: הגרון יורד, מכסה הגרון מתרומם, מיתרי הקול נפתחים והנשימה חוזרת.",
    ],
    tongue: "rest",
    velum: "rest",
    larynxUp: false,
    epiglottis: "rest",
    folds: "open",
    ues: true,
    breathing: "on",
    bolus: [
      [340, 468],
      [340, 530],
      [340, 600],
      [340, 640],
    ],
    bolusOpacity: [1, 1, 1, 0],
    tone: "normal",
  },
  {
    id: "penetration",
    title: "כשמשהו מקדים: חדירה",
    body: [
      "אם התזמון מאחר, או שמכסה הגרון לא נסגר עד הסוף, חלק קטן מהמזון יכול להיכנס לכניסת הגרון ולהיעצר מעל מיתרי הקול.",
      "זה נקרא חדירה (Penetration). לפעמים הגוף מפנה את החומר בעצמו, ולפעמים הוא ממשיך הלאה.",
    ],
    tongue: "pharyngeal",
    velum: "up",
    larynxUp: true,
    epiglottis: "partial",
    folds: "closed",
    ues: false,
    breathing: "off",
    bolus: [
      [306, 266],
      [334, 300],
      [338, 360],
      [340, 430],
      [340, 468],
    ],
    particle: [
      [312, 300],
      [314, 340],
      [304, 372],
      [296, 398],
    ],
    tone: "issue",
  },
  {
    id: "aspiration",
    title: "אספירציה, והשיעול שמגן",
    body: [
      "כשמזון או נוזל עוברים מתחת למיתרי הקול, אל הקנה, זו אספירציה.",
      "ברוב המקרים הגוף מגיב בשיעול חזק, שמנסה להוציא את החומר החוצה. השיעול הוא רפלקס הגנה חשוב.",
    ],
    tongue: "rest",
    velum: "rest",
    larynxUp: false,
    epiglottis: "rest",
    folds: "open",
    ues: false,
    breathing: "on",
    bolus: [[340, 640]],
    bolusOpacity: [0],
    particle: [
      [296, 398],
      [296, 470],
      [296, 530],
      [296, 470],
    ],
    cough: true,
    tone: "issue",
  },
  {
    id: "silent",
    title: "אספירציה שקטה",
    body: [
      "אצל חלק מהאנשים החומר מגיע לקנה, ואין שיעול, אין שינוי בפנים ואין שום סימן חיצוני.",
      "לכן מבחוץ הכול יכול להיראות תקין. כדי לזהות אספירציה שקטה באופן אמין נדרשת בדיקה מכשירית, כמו FEES או VFSS, שהערכה קלינית יודעת מתי להמליץ עליה.",
    ],
    tongue: "rest",
    velum: "rest",
    larynxUp: false,
    epiglottis: "rest",
    folds: "open",
    ues: false,
    breathing: "on",
    bolus: [[340, 640]],
    bolusOpacity: [0],
    particle: [
      [296, 398],
      [296, 480],
      [296, 560],
    ],
    silent: true,
    tone: "issue",
  },
];

/* Shapes: every variant of a part shares the same path commands so they can morph. */
const TONGUE = {
  rest: "M142,256 C160,242 210,236 262,242 C290,248 300,272 298,304 C297,322 293,336 288,346 C262,354 226,352 196,338 C170,324 150,296 142,256 Z",
  transit:
    "M142,236 C160,222 214,220 258,236 C286,246 298,272 298,304 C297,322 293,336 288,346 C262,354 226,352 196,338 C170,324 150,296 142,236 Z",
  pharyngeal:
    "M142,232 C160,220 214,218 262,226 C296,236 318,264 318,300 C317,324 302,340 290,348 C262,354 226,352 196,338 C170,324 150,296 142,232 Z",
};
const VELUM = {
  rest: "M290,208 C305,212 318,228 322,250 C324,262 316,266 310,258 C302,246 296,232 290,222 Z",
  up: "M290,208 C305,200 324,190 344,188 C352,190 352,200 344,204 C324,210 304,216 290,222 Z",
};
const EPIGLOTTIS = {
  rest: "M284,372 C288,350 298,330 312,314 C318,308 323,312 320,320 C308,336 298,356 294,380 Z",
  partial: "M284,372 C292,352 304,340 318,344 C324,348 322,356 316,354 C304,354 296,364 292,380 Z",
  closed: "M284,372 C292,360 306,358 320,372 C326,378 322,386 316,382 C306,374 296,374 290,380 Z",
};
const FOLDS = {
  open: { front: "M272,424 L288,432 L272,440 Z", back: "M318,424 L302,432 L318,440 Z" },
  closed: { front: "M272,424 L295,432 L272,440 Z", back: "M318,424 L295,432 L318,440 Z" },
};

const AIR =
  "M152,152 C200,138 290,136 350,150 L352,300 C354,380 354,440 352,480 L318,480 L318,640 L272,640 L272,380 C266,350 250,300 246,272 C200,262 162,258 138,252 L136,236 L142,214 C142,190 144,170 152,152 Z";
const HEAD =
  "M150,8 C146,60 142,95 140,118 C128,140 108,165 96,186 C104,196 118,201 128,204 C122,214 118,224 118,233 L126,246 L118,258 C120,280 126,300 136,312 C150,330 172,338 196,346 C204,400 206,500 206,640 L376,640 L376,8 Z";
const PALATE = "M138,206 C190,200 250,200 292,208 L292,222 C250,216 190,218 138,226 Z";
const AIRFLOW = "M168,176 C230,166 300,166 330,182 C344,214 344,260 334,300 C326,330 312,360 298,392 L296,600";

const ease = [0.16, 1, 0.3, 1] as const;

function Figure({ stage, replay }: { stage: Stage; replay: number }) {
  const reduce = useReducedMotion();
  const t = (d: number) => (reduce ? { duration: 0 } : { duration: d, ease });
  const xs = stage.bolus.map((p) => p[0]);
  const ys = stage.bolus.map((p) => p[1]);
  const titleId = useId();

  return (
    <svg viewBox="84 120 436 520" className="h-full w-full" role="img" aria-labelledby={titleId}>
      <title id={titleId}>
        {`איור סכמטי של חתך צד של הפה והגרון. שלב מוצג: ${stage.title}`}
      </title>
      <defs>
        <linearGradient id="fadeBack" x1="0" x2="1">
          <stop offset="0.82" stopColor="var(--cream)" stopOpacity="1" />
          <stop offset="1" stopColor="var(--cream)" stopOpacity="0" />
        </linearGradient>
        <clipPath id="frame">
          <rect x="84" y="120" width="436" height="520" />
        </clipPath>
      </defs>

      <g clipPath="url(#frame)">
        {/* Tissue */}
        <path d={HEAD} fill="url(#fadeBack)" stroke="var(--line)" strokeWidth="1.5" />
        {/* Air spaces */}
        <path d={AIR} fill="var(--bg)" stroke="var(--sage)" strokeWidth="1.4" />

        {/* Breathing airflow */}
        <motion.path
          d={AIRFLOW}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeDasharray="4 9"
          strokeLinecap="round"
          className={stage.breathing === "on" ? "airflow" : ""}
          animate={{ opacity: stage.breathing === "on" ? 0.55 : 0 }}
          transition={t(0.4)}
        />

        {/* Hard palate */}
        <path d={PALATE} fill="var(--sage-tint)" stroke="var(--sage)" strokeWidth="1.4" />
        {/* Soft palate */}
        <motion.path
          initial={false}
          animate={{ d: VELUM[stage.velum] }}
          transition={t(0.6)}
          fill="var(--sage-tint)"
          stroke="var(--sage)"
          strokeWidth="1.4"
        />
        {/* Tongue */}
        <motion.path
          initial={false}
          animate={{ d: TONGUE[stage.tongue] }}
          transition={t(0.6)}
          fill="color-mix(in oklab, var(--alert) 22%, var(--cream))"
          stroke="color-mix(in oklab, var(--alert) 45%, var(--line))"
          strokeWidth="1.4"
        />

        {/* Oesophagus */}
        <line x1="328" y1="480" x2="328" y2="640" stroke="var(--sage)" strokeWidth="1.4" />
        <line x1="352" y1="480" x2="352" y2="640" stroke="var(--sage)" strokeWidth="1.4" />
        <motion.rect
          initial={false}
          animate={{ width: stage.ues ? 18 : 2, x: stage.ues ? 331 : 339 }}
          transition={t(0.5)}
          y="482"
          height="160"
          rx="1"
          fill="var(--bg)"
          stroke="var(--sage)"
          strokeWidth="1"
        />

        {/* Larynx group: elevates during the swallow */}
        <motion.g initial={false} animate={{ y: stage.larynxUp ? -12 : 0, x: stage.larynxUp ? -4 : 0 }} transition={t(0.6)}>
          {/* Wall between trachea and oesophagus (arytenoid region) */}
          <path d="M318,384 C320,376 326,376 328,384 L328,660 L318,660 Z" fill="var(--cream)" stroke="var(--sage)" strokeWidth="1.4" />
          {/* Vocal folds */}
          <motion.path initial={false} animate={{ d: FOLDS[stage.folds].front }} transition={t(0.4)} fill="var(--sage-deep)" />
          <motion.path initial={false} animate={{ d: FOLDS[stage.folds].back }} transition={t(0.4)} fill="var(--sage-deep)" />
          {/* Epiglottis */}
          <motion.path
            initial={false}
            animate={{ d: EPIGLOTTIS[stage.epiglottis] }}
            transition={t(0.55)}
            fill="var(--sage-tint)"
            stroke="var(--sage-deep)"
            strokeWidth="1.4"
          />
        </motion.g>

        {/* Bolus */}
        <motion.ellipse
          key={`b-${stage.id}-${replay}`}
          rx="12"
          ry="8"
          fill="var(--food)"
          stroke="color-mix(in oklab, var(--food) 60%, var(--ink))"
          strokeWidth="1.2"
          initial={{ cx: xs[0], cy: ys[0], opacity: stage.bolusOpacity?.[0] ?? 1 }}
          animate={{ cx: xs, cy: ys, opacity: stage.bolusOpacity ?? 1 }}
          transition={reduce ? { duration: 0 } : { duration: 1.8, ease: "easeInOut", delay: 0.25 }}
        />

        {/* Particle that goes the wrong way */}
        {stage.particle && (
          <motion.circle
            key={`p-${stage.id}-${replay}`}
            r="5.5"
            fill="var(--food)"
            stroke="var(--alert)"
            strokeWidth="1.6"
            initial={{ cx: stage.particle[0][0], cy: stage.particle[0][1] }}
            animate={{ cx: stage.particle.map((p) => p[0]), cy: stage.particle.map((p) => p[1]) }}
            transition={reduce ? { duration: 0 } : { duration: 2.2, ease: "easeInOut", delay: 0.6 }}
          />
        )}

        {/* Cough response */}
        {stage.cough && (
          <motion.g
            key={`c-${replay}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0.9] }}
            transition={reduce ? { duration: 0 } : { duration: 1.6, delay: 1.6 }}
            stroke="var(--alert)"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
          >
            <path d="M110,238 q-7,9 0,18" />
            <path d="M101,231 q-11,16 0,32" />
            <path d="M296,520 L296,470" strokeDasharray="3 5" />
          </motion.g>
        )}

        {/* Silent: highlight the trachea where material stays unnoticed */}
        {stage.silent && (
          <motion.rect
            key={`s-${replay}`}
            x="274"
            y="460"
            width="42"
            height="150"
            rx="8"
            fill="var(--alert)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.12 }}
            transition={reduce ? { duration: 0 } : { duration: 0.8, delay: 2 }}
          />
        )}
      </g>

      {/* Labels (posterior side) */}
      <g fontFamily="var(--font-sans)" fontSize="15" fontWeight="600" fill="var(--ink)">
        <Label y={196} from={[304, 230]} text="חך רך" />
        <Label y={270} from={[350, 270]} text="לוע" />
        <Label y={330} from={[318, 318]} text="מכסה הגרון" />
        <Label y={432} from={[302, 432]} text="מיתרי הקול" />
        <Label y={512} from={[352, 512]} text="ושט" />
        <Label y={590} from={[300, 590]} text="קנה הנשימה" />
        <text x="214" y="300" textAnchor="middle" fill="var(--ink)">
          לשון
        </text>
        <text x="236" y="186" textAnchor="middle" fill="var(--ink-soft)" fontSize="14">
          חלל האף
        </text>
      </g>
    </svg>
  );
}

function Label({ y, from, text }: { y: number; from: Pt; text: string }) {
  return (
    <g>
      <line x1={from[0]} y1={from[1]} x2={386} y2={y} stroke="var(--ink-soft)" strokeWidth="0.9" />
      <circle cx={from[0]} cy={from[1]} r="2.4" fill="var(--ink-soft)" />
      <text x={392} y={y + 5} textAnchor="start" direction="ltr" unicodeBidi="plaintext">
        {text}
      </text>
    </g>
  );
}

export function SwallowStory() {
  const [active, setActive] = useState(0);
  const [replay, setReplay] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const reduce = useReducedMotion();
  const stage = STAGES[active];

  const goTo = (i: number) => {
    setActive(i);
    stepRefs.current[i]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  return (
    <div className="relative grid gap-x-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {/* Steps (text): first column = visual right in RTL */}
      <div className="order-2 lg:order-1">
        {STAGES.map((s, i) => (
          <motion.article
            key={s.id}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            onViewportEnter={() => setActive(i)}
            viewport={{ amount: 0.6, margin: "-10% 0px -10% 0px" }}
            className="flex min-h-[52svh] flex-col justify-center py-10 lg:min-h-[60svh]"
            aria-labelledby={`swallow-step-${s.id}`}
          >
            <div
              className={`rounded-[var(--radius-panel)] border p-7 transition-[border-color,background-color,opacity] duration-500 sm:p-9 ${
                active === i
                  ? s.tone === "issue"
                    ? "border-alert/40 bg-surface"
                    : "border-accent/40 bg-surface"
                  : "border-line bg-transparent opacity-[0.88]"
              }`}
            >
              <p className={`mb-2 text-[0.95rem] font-bold ${s.tone === "issue" ? "text-alert" : "text-accent"}`}>
                {s.tone === "issue" ? "כשמשהו משתבש" : "בליעה תקינה"}
              </p>
              <h3 id={`swallow-step-${s.id}`} className="mb-4 text-[1.75rem] sm:text-[2rem]">
                {s.title}
              </h3>
              <div className="space-y-3 text-ink-soft">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
        <SourceRefs ids={["matsuo-palmer-2008", "rosenbek-1996", "ramsey-2005", "asha-adult-dysphagia"]} className="pb-6" />
      </div>

      {/* Sticky figure */}
      <div className="order-1 lg:order-2">
        <div className="sticky top-[4.75rem] z-[3] -mx-5 border-b border-line bg-bg/95 px-5 pb-3 pt-3 sm:-mx-8 sm:px-8 lg:top-24 lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:pt-0">
          <figure className="relative mx-auto h-[38svh] max-w-[560px] lg:h-[min(76svh,640px)]">
            <Figure stage={stage} replay={replay} />
          </figure>
          <div className="mx-auto mt-2 flex max-w-[560px] flex-wrap items-center justify-between gap-3">
            <ol className="flex items-center gap-1.5" aria-label="מעבר בין שלבי ההמחשה">
              {STAGES.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`שלב ${i + 1}: ${s.title}`}
                    aria-current={active === i ? "step" : undefined}
                    className={`inline-flex size-10 items-center justify-center rounded-full border text-[0.95rem] font-bold transition-colors ${
                      active === i
                        ? s.tone === "issue"
                          ? "border-alert bg-alert text-bg"
                          : "border-accent bg-accent text-accent-ink"
                        : "border-line text-ink-soft hover:border-accent"
                    }`}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => setReplay((r) => r + 1)}
              className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-full px-3 text-[0.95rem] font-semibold text-accent hover:bg-accent-tint"
            >
              <ArrowCounterClockwise size={20} aria-hidden="true" />
              הפעלה חוזרת
            </button>
          </div>
          <div className="mx-auto mt-1 hidden max-w-[560px] items-center gap-5 text-[0.9rem] text-ink-soft lg:flex">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block size-3 rounded-full bg-[var(--food)]" aria-hidden="true" /> מזון
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-0.5 w-5 border-t-2 border-dashed border-accent" aria-hidden="true" /> אוויר בנשימה
            </span>
            <span>איור סכמטי, לא בקנה מידה</span>
          </div>
        </div>
      </div>
    </div>
  );
}

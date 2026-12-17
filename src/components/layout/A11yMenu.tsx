"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { TextAa, X } from "@phosphor-icons/react";
import { useA11y, type TextSize } from "./A11yProvider";

const sizes: { v: TextSize; label: string }[] = [
  { v: "base", label: "רגיל" },
  { v: "lg", label: "גדול" },
  { v: "xl", label: "גדול מאוד" },
];

export function A11yMenu() {
  const { prefs, set } = useA11y();
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border border-line px-3.5 text-[0.95rem] font-semibold text-ink hover:border-accent hover:text-accent"
      >
        <TextAa size={20} aria-hidden="true" />
        <span>נגישות</span>
      </button>
      {open && (
        <div
          id={id}
          role="dialog"
          aria-label="הגדרות תצוגה ונגישות"
          className="absolute end-0 top-[calc(100%+0.5rem)] z-40 w-[min(20rem,calc(100vw-2.5rem))] rounded-[var(--radius-panel)] border border-line bg-surface p-5 shadow-[0_24px_60px_-24px_rgb(var(--shadow)/0.45)]"
        >
          <div className="mb-3 flex items-center justify-between">
            <p className="font-display text-lg font-semibold">התאמת התצוגה</p>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                btn.current?.focus();
              }}
              className="inline-flex size-10 items-center justify-center rounded-full hover:bg-cream"
              aria-label="סגירה"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <fieldset>
            <legend className="mb-2 text-[0.95rem] font-semibold">גודל טקסט</legend>
            <div className="grid grid-cols-3 gap-2">
              {sizes.map((s) => (
                <button
                  key={s.v}
                  type="button"
                  aria-pressed={prefs.text === s.v}
                  onClick={() => set({ text: s.v })}
                  className={`min-h-[2.75rem] rounded-full border text-[0.95rem] font-semibold ${
                    prefs.text === s.v
                      ? "border-accent bg-accent text-accent-ink"
                      : "border-line hover:border-accent"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-4 space-y-2">
            <Toggle label="ניגודיות גבוהה" on={prefs.contrast} onChange={(v) => set({ contrast: v })} />
            <Toggle label="הפחתת תנועה ואנימציות" on={prefs.motion} onChange={(v) => set({ motion: v })} />
          </div>

          <p className="mt-4 text-[0.85rem] text-ink-soft">
            ההגדרות נשמרות רק בדפדפן הזה.{" "}
            <Link href="/accessibility" className="underline underline-offset-4">
              הצהרת נגישות
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}

function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex min-h-[2.75rem] w-full items-center justify-between rounded-xl px-1 text-start text-[0.95rem] font-semibold hover:bg-cream"
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`relative h-7 w-12 rounded-full transition-colors ${on ? "bg-accent" : "bg-line"}`}
      >
        <span
          className={`absolute top-1 size-5 rounded-full bg-surface shadow transition-[inset-inline-start] ${
            on ? "start-6" : "start-1"
          }`}
        />
      </span>
    </button>
  );
}

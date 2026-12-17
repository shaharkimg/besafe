"use client";

import { MotionConfig } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * Visitor display preferences: text size, high contrast, reduced motion.
 * Stored only in this browser (localStorage), never sent anywhere.
 * An inline script in <head> applies them before paint (see layout.tsx).
 */
export type TextSize = "base" | "lg" | "xl";
type Prefs = { text: TextSize; contrast: boolean; motion: boolean };

const KEY = "a11y-prefs";
const defaults: Prefs = { text: "base", contrast: false, motion: false };

const Ctx = createContext<{ prefs: Prefs; set: (p: Partial<Prefs>) => void }>({
  prefs: defaults,
  set: () => {},
});

export const useA11y = () => useContext(Ctx);

function apply(p: Prefs) {
  const el = document.documentElement;
  if (p.text === "base") el.removeAttribute("data-text");
  else el.setAttribute("data-text", p.text);
  if (p.contrast) el.setAttribute("data-contrast", "high");
  else el.removeAttribute("data-contrast");
  if (p.motion) el.setAttribute("data-motion", "reduce");
  else el.removeAttribute("data-motion");
}

export function A11yProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(defaults);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from storage once
      if (raw) setPrefs({ ...defaults, ...JSON.parse(raw) });
    } catch {}
  }, []);

  const set = useCallback((p: Partial<Prefs>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...p };
      apply(next);
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  return (
    <Ctx.Provider value={{ prefs, set }}>
      <MotionConfig reducedMotion={prefs.motion ? "always" : "user"}>{children}</MotionConfig>
    </Ctx.Provider>
  );
}

/** Runs before hydration to avoid a flash of the wrong size/contrast. */
export const a11yBootScript = `try{var p=JSON.parse(localStorage.getItem('${KEY}')||'{}');var e=document.documentElement;if(p.text&&p.text!=='base')e.setAttribute('data-text',p.text);if(p.contrast)e.setAttribute('data-contrast','high');if(p.motion)e.setAttribute('data-motion','reduce');}catch(_){}`;

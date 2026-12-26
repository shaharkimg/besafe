import type { ReactNode } from "react";

/**
 * Calm entrance for the hero copy. Pure CSS (no JS, no opacity:0 start) so the
 * headline paints immediately and stays the LCP element; disabled under reduced motion.
 */
export function HeroIntro({ children }: { children: ReactNode }) {
  return <div className="hero-rise">{children}</div>;
}

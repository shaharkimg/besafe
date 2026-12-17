import Link from "next/link";
import { site } from "@/content/site";

/** Simple geometric mark: a calm arc inside a circle (the path of a swallow). */
export function Logo() {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label={`${site.brandName}, לעמוד הבית`}>
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
        <circle cx="20" cy="20" r="19" fill="var(--sage-tint)" />
        <path
          d="M13 11c9 1 13 5 9 10s-4 8 4 10"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="13" cy="11" r="2.6" fill="var(--sage-deep)" />
      </svg>
      <span className="leading-tight">
        <span className="block font-display text-[1.35rem] font-semibold text-ink">{site.brandName}</span>
        <span className="block text-[0.82rem] font-semibold text-ink-soft">{site.brandTagline}</span>
      </span>
    </Link>
  );
}

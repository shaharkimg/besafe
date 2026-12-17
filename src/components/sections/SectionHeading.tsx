import type { ReactNode } from "react";

/**
 * Section header: stacked (headline, then intro), never split-column.
 * Eyebrows are rationed site-wide (max 1 per 3 sections).
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  className = "",
  as: Tag = "h2",
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={`max-w-[46rem] ${className}`}>
      {eyebrow && <p className="mb-4 text-[0.95rem] font-bold tracking-wide text-sage-deep">{eyebrow}</p>}
      <Tag
        id={id}
        className={
          Tag === "h1"
            ? "text-[2.4rem] leading-[1.12] sm:text-[3rem] lg:text-[3.6rem]"
            : "text-[2.05rem] leading-[1.15] sm:text-[2.5rem] lg:text-[2.9rem]"
        }
      >
        {title}
      </Tag>
      {intro && <div className="mt-5 max-w-[62ch] text-[1.15rem] text-ink-soft">{intro}</div>}
    </div>
  );
}

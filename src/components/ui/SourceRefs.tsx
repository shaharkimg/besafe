import Link from "next/link";
import { sourceById } from "@/content/sources";

/** Small inline citation list linking to the sources page. */
export function SourceRefs({ ids, className = "" }: { ids: string[]; className?: string }) {
  const list = ids.map(sourceById).filter(Boolean);
  if (!list.length) return null;
  return (
    <p className={`text-[0.85rem] leading-relaxed text-ink-soft ${className}`}>
      <span className="font-semibold">מקורות: </span>
      {list.map((s, i) => (
        <span key={s!.id}>
          <Link
            href={`/sources#${s!.id}`}
            className="underline decoration-line underline-offset-4 hover:decoration-accent"
          >
            {s!.short}
          </Link>
          {i < list.length - 1 ? "; " : ""}
        </span>
      ))}
    </p>
  );
}

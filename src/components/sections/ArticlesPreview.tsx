import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { getAllArticles } from "@/lib/articles";

/** Editorial index: one featured article + a compact list. */
export function ArticlesPreview() {
  const all = getAllArticles();
  const [featured, ...rest] = all;
  const list = rest.slice(0, 5);
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
      <Link
        href={`/articles/${featured.slug}`}
        className="group flex flex-col justify-between rounded-[var(--radius-panel)] bg-sage-deep p-8 text-bg transition-transform duration-500 hover:-translate-y-1 sm:p-11"
      >
        <span className="text-[0.95rem] font-semibold opacity-85">{featured.category}</span>
        <span className="mt-16 block">
          <span className="block font-display text-[2rem] leading-tight sm:text-[2.5rem]">{featured.title}</span>
          <span className="mt-4 block max-w-[46ch] text-[1.1rem] opacity-90">{featured.summary}</span>
          <span className="mt-7 inline-flex items-center gap-2 font-bold underline decoration-1 underline-offset-[6px] group-hover:decoration-2">
            לקריאה
            <ArrowLeft size={20} aria-hidden="true" />
          </span>
        </span>
      </Link>
      <ul className="divide-y divide-line">
        {list.map((a) => (
          <li key={a.slug}>
            <Link href={`/articles/${a.slug}`} className="group flex items-start justify-between gap-5 py-5">
              <span>
                <span className="block text-[0.9rem] font-semibold text-sage-deep">{a.category}</span>
                <span className="mt-1 block font-display text-[1.3rem] leading-snug group-hover:text-accent">{a.title}</span>
              </span>
              <ArrowLeft size={22} aria-hidden="true" className="mt-7 shrink-0 text-accent transition-transform group-hover:-translate-x-1" />
            </Link>
          </li>
        ))}
        <li className="pt-6">
          <Link href="/articles" className="font-bold text-accent underline underline-offset-[6px]">
            לכל {all.length} המאמרים במרכז הידע
          </Link>
        </li>
      </ul>
    </div>
  );
}

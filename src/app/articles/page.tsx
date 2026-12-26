import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/sections/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container } from "@/components/ui/Container";
import { getAllArticles } from "@/lib/articles";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "מרכז ידע על קשיי בליעה במבוגרים",
  description:
    "מאמרים בשפה פשוטה ומבוססת מקורות על קשיי בליעה: סימנים, אירוע מוחי, פרקינסון, דמנציה, אספירציה שקטה, מרקמים ו-IDDSI, וסוגי הערכות הבליעה.",
  path: "/articles",
});

export default function ArticlesIndex() {
  const all = getAllArticles();
  const categories = Array.from(new Set(all.map((a) => a.category)));
  return (
    <>
      <PageHeader
        title="מרכז ידע"
        crumbs={[{ name: "מרכז ידע", path: "/articles" }]}
        intro={
          <p>
            מאמרים קצרים בשפה פשוטה, מבוססים על מקורות מקצועיים. הם נועדו לעזור להבין ולשאול את השאלות הנכונות, ואינם
            מחליפים הערכה אישית.
          </p>
        }
      >
        <nav aria-label="קטגוריות" className="mt-8 flex flex-wrap gap-2">
          {categories.map((c, i) => (
            <a
              key={c}
              href={`#cat-${i}`}
              className="inline-flex min-h-[2.75rem] items-center rounded-full border border-line bg-surface px-4 font-semibold hover:border-accent hover:text-accent"
            >
              {c}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="py-14 sm:py-20">
        <Container className="space-y-16">
          {categories.map((c, i) => {
            const items = all.filter((a) => a.category === c);
            return (
              <section key={c} id={`cat-${i}`} aria-labelledby={`cat-${i}-title`} className="scroll-mt-28">
                <h2 id={`cat-${i}-title`} className="text-[1.9rem] sm:text-[2.2rem]">
                  {c}
                </h2>
                <ul className="mt-6 grid gap-x-10 border-t border-line md:grid-cols-2">
                  {items.map((a) => (
                    <li key={a.slug} className="border-b border-line">
                      <Link href={`/articles/${a.slug}`} className="group flex h-full items-start justify-between gap-5 py-6">
                        <span>
                          <span className="block font-display text-[1.4rem] leading-snug group-hover:text-accent">
                            {a.title}
                          </span>
                          <span className="mt-2 line-clamp-2 block text-ink-soft">{a.description}</span>
                          <span className="mt-2 block text-[0.9rem] text-ink-soft">{a.readingMinutes} דקות קריאה</span>
                        </span>
                        <ArrowLeft
                          size={22}
                          aria-hidden="true"
                          className="mt-1.5 shrink-0 text-accent transition-transform group-hover:-translate-x-1"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </Container>
      </div>
      <CtaBand />
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Info } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/sections/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container } from "@/components/ui/Container";
import { getAllArticles, getArticle } from "@/lib/articles";
import { sourceById } from "@/content/sources";
import { site, emergency } from "@/content/site";
import { formatDate } from "@/lib/format";
import { JsonLd, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return pageMeta({ title: a.title, description: a.description, path: `/articles/${a.slug}`, type: "article" });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const all = getAllArticles();
  const related = a.related.map((s) => all.find((x) => x.slug === s)).filter((x) => !!x);
  const refs = a.sources.map(sourceById).filter((s) => !!s);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    headline: a.title,
    description: a.description,
    inLanguage: "he",
    url: `${site.url}/articles/${a.slug}`,
    dateModified: a.updated,
    lastReviewed: a.updated,
    audience: { "@type": "PeopleAudience", audienceType: "מטופלים, בני משפחה ומטפלים" },
    publisher: { "@id": `${site.url}/#practice` },
    citation: refs.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHeader
        title={a.title}
        crumbs={[
          { name: "מרכז ידע", path: "/articles" },
          { name: a.title, path: `/articles/${a.slug}` },
        ]}
      >
        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[0.98rem] text-ink-soft">
          <span className="font-semibold text-sage-deep">{a.category}</span>
          <span>
            עודכן: <time dateTime={a.updated}>{formatDate(a.updated)}</time>
          </span>
          <span>{a.readingMinutes} דקות קריאה</span>
        </p>
      </PageHeader>

      <Container className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
        <article className="min-w-0">
          <div className="rounded-[var(--radius-panel)] bg-sage-tint p-6 sm:p-8">
            <p className="font-bold text-sage-deep">בקצרה</p>
            <p className="mt-2 text-[1.15rem] leading-relaxed text-ink">{a.summary}</p>
          </div>

          {a.headings.length > 2 && (
            <nav aria-labelledby="toc-mobile" className="mt-8 lg:hidden">
              <details className="rounded-[var(--radius-panel)] border border-line">
                <summary id="toc-mobile" className="cursor-pointer list-none px-5 py-4 font-bold">
                  תוכן העניינים
                </summary>
                <ol className="space-y-2 px-5 pb-5">
                  {a.headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-accent underline-offset-4 hover:underline">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            </nav>
          )}

          <div className="prose-he mt-4" dangerouslySetInnerHTML={{ __html: a.html }} />

          <aside
            aria-label="הבהרה"
            className="mt-12 flex max-w-[68ch] gap-3 rounded-[var(--radius-panel)] border border-line bg-surface p-5 text-[0.98rem] text-ink-soft"
          >
            <Info size={24} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
            <p>
              המידע במאמר כללי ואינו מחליף הערכה, אבחון או טיפול אישי. אין לשנות מזון, שתייה, תרופות או תנוחה על
              סמך מאמר זה. במצב חירום התקשרו ל{emergency.service}: {emergency.number}.{" "}
              <Link href="/disclaimer" className="text-accent underline underline-offset-4">
                להבהרה המלאה
              </Link>
            </p>
          </aside>

          {refs.length > 0 && (
            <section aria-labelledby="refs-title" className="mt-12 max-w-[68ch]">
              <h2 id="refs-title" className="text-[1.5rem]">
                מקורות
              </h2>
              <ol className="mt-4 list-decimal space-y-2 ps-5 text-[0.95rem] text-ink-soft">
                {refs.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noopener" dir="auto" className="underline underline-offset-4 hover:text-accent">
                      {s.title}
                    </a>
                    <span>. {s.publisher}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-[0.9rem] text-ink-soft">
                <Link href="/sources" className="underline underline-offset-4">
                  למאגר המקורות המלא
                </Link>
              </p>
            </section>
          )}
        </article>

        <aside className="hidden lg:block" aria-label="ניווט במאמר">
          <div className="sticky top-28 space-y-8">
            {a.headings.length > 2 && (
              <nav aria-labelledby="toc-desktop">
                <p id="toc-desktop" className="font-bold">
                  במאמר הזה
                </p>
                <ol className="mt-3 space-y-2.5 border-s-2 border-line ps-4 text-[0.98rem]">
                  {a.headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-ink-soft hover:text-accent">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </div>
        </aside>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line bg-cream py-14 sm:py-16">
          <Container>
            <h2 id="related-title" className="text-[1.8rem]">
              להמשך קריאה
            </h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/articles/${r.slug}`}
                    className="group flex h-full flex-col justify-between gap-6 rounded-[var(--radius-panel)] bg-surface p-6 transition-transform hover:-translate-y-0.5"
                  >
                    <span>
                      <span className="block text-[0.9rem] font-semibold text-sage-deep">{r.category}</span>
                      <span className="mt-1 block font-display text-[1.3rem] leading-snug group-hover:text-accent">
                        {r.title}
                      </span>
                    </span>
                    <ArrowLeft size={22} aria-hidden="true" className="text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  );
}

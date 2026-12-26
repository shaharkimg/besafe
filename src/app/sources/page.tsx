import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { sources, type Source } from "@/content/sources";
import { evidenceLabels, type EvidenceKind } from "@/content/clinical";
import { site } from "@/content/site";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "מקורות מקצועיים",
  description:
    "מאגר המקורות שעליהם מבוסס המידע באתר: הנחיות ASHA, NHS, ESSD, IDDSI, משרד הבריאות ומחקרים שפורסמו בכתבי עת מקצועיים.",
  path: "/sources",
});

const kindLabel: Record<Source["kind"], string> = {
  guideline: "הנחיות וסקירות של ארגונים מקצועיים",
  review: "סקירות מחקר",
  study: "מחקרים",
  standard: "תקנים ומסגרות",
  "patient-info": "מידע לציבור",
  regulation: "משרד הבריאות",
};

const evidenceExplain: Record<EvidenceKind, string> = {
  fact: "ממצא שמתואר באופן עקבי בספרות המקצועית או בהנחיות של ארגונים מקצועיים.",
  sign: "סימן שעשוי להופיע בקשיי בליעה, אבל יכולות להיות לו גם סיבות אחרות. אינו מעיד על אבחנה.",
  risk: "מצב שמגביר את הסבירות לקשיי בליעה. אינו אומר שקושי קיים בהכרח.",
  individual: "נושא שבו ההמלצה תלויה באדם ובממצאי ההערכה, ולכן אין לו תשובה כללית.",
};

export default function SourcesPage() {
  const kinds = Array.from(new Set(sources.map((s) => s.kind)));
  return (
    <>
      <PageHeader
        title="מקורות מקצועיים"
        crumbs={[{ name: "מקורות", path: "/sources" }]}
        intro={
          <p>
            המידע באתר מבוסס על הנחיות של ארגונים מקצועיים ועל מחקרים שפורסמו בכתבי עת. בכל מקום באתר מופיע קישור
            למקורות הרלוונטיים. התוכן נבדק לאחרונה ב-{formatDate(site.contentReviewedAt)}.
          </p>
        }
      />
      <section aria-labelledby="ev-title" className="border-b border-line py-14 sm:py-16">
        <Container>
          <h2 id="ev-title" className="text-[1.8rem]">
            איך לקרוא את המידע באתר
          </h2>
          <p className="mt-3 max-w-[64ch] text-ink-soft">
            לצד חלק מהמידע מופיעה תווית שמבחינה בין סוגי מידע שונים. ההבחנה חשובה: סימן אפשרי אינו אבחנה, וגורם סיכון
            אינו ודאות.
          </p>
          <dl className="mt-8 grid gap-6 md:grid-cols-2">
            {(Object.keys(evidenceLabels) as EvidenceKind[]).map((k) => (
              <div key={k} className="border-t-2 border-sage pt-4">
                <dt className="font-bold">{evidenceLabels[k]}</dt>
                <dd className="mt-1 text-ink-soft">{evidenceExplain[k]}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <div className="py-14 sm:py-16">
        <Container className="space-y-14">
          {kinds.map((k) => (
            <section key={k} aria-labelledby={`k-${k}`}>
              <h2 id={`k-${k}`} className="text-[1.6rem]">
                {kindLabel[k]}
              </h2>
              <ol className="mt-5 divide-y divide-line border-y border-line">
                {sources
                  .filter((s) => s.kind === k)
                  .map((s) => (
                    <li key={s.id} id={s.id} className="scroll-mt-28 py-5 target:bg-accent-tint">
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener"
                        dir="auto"
                        className="font-semibold text-ink underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent"
                      >
                        {s.title}
                      </a>
                      <p className="mt-1 text-[0.95rem] text-ink-soft" dir="auto">
                        {s.publisher}, {s.year}
                      </p>
                      <p className="mt-2 text-[0.98rem]">
                        <span className="font-semibold">משמש באתר עבור: </span>
                        <span className="text-ink-soft">{s.usedFor}</span>
                      </p>
                    </li>
                  ))}
              </ol>
            </section>
          ))}
        </Container>
      </div>
    </>
  );
}

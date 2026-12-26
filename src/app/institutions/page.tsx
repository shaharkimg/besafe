import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceValue } from "@/components/ui/ServiceValue";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "לבתי אבות, דיור מוגן וצוותים רפואיים",
  description:
    "שיתוף פעולה עם בתי אבות, דיור מוגן, חברות סיעוד וצוותים רפואיים: הערכות בליעה במקום, עבודה עם הצוות והפניה מסודרת.",
  path: "/institutions",
});

const audiences = [
  { t: "בתי אבות ודיור מוגן", d: "הערכות לדיירים במקום מגוריהם, בשעות הארוחה הרגילות ובשיתוף הצוות המטפל." },
  { t: "חברות סיעוד ומטפלים", d: "המלצות ברורות שמטפלים יכולים ליישם בארוחות היומיומיות, והסבר על סימנים שכדאי לדווח עליהם." },
  { t: "רופאי משפחה וגריאטרים", d: "מענה להפניה של מטופלים שמתקשים להגיע למרפאה, וסיכום מקצועי לרופא המפנה." },
  { t: "צוותי שיקום ובריאות בבית", d: "המשך מעקב אחרי שחרור מבית חולים, ותיאום עם דיאטנית, אחות, פיזיותרפיסט ומרפא בעיסוק." },
];

const referral = [
  "סיבת הפנייה ומה נצפה בארוחות",
  "אבחנות רלוונטיות ואשפוזים אחרונים",
  "המלצות קיימות על מרקמים, סמיכות או אופן האכלה",
  "רשימת תרופות עדכנית",
  "איש קשר בצוות ושעות הארוחה במסגרת",
];

export default function InstitutionsPage() {
  return (
    <>
      <PageHeader
        title="לבתי אבות, דיור מוגן וצוותים רפואיים"
        crumbs={[{ name: "למוסדות וצוותים", path: "/institutions" }]}
        intro={
          <p>
            בליעה בטוחה היא עבודת צוות. אני עובדת לצד הצוות המטפל, כדי שההמלצות יתאימו לשגרה של המסגרת ויהיה אפשר
            ליישם אותן בכל ארוחה.
          </p>
        }
      />

      <section aria-labelledby="aud-title" className="py-20 sm:py-24">
        <Container>
          <SectionHeading id="aud-title" title="עם מי אני עובדת" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {audiences.map((a, i) => (
              <div
                key={a.t}
                className={`rounded-[var(--radius-panel)] p-7 sm:p-8 ${i === 0 ? "bg-sage-tint" : "border border-line bg-surface"}`}
              >
                <h3 className="text-[1.35rem]">{a.t}</h3>
                <p className="mt-2 text-ink-soft">{a.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 max-w-[68ch] text-ink-soft">
            <p className="font-bold text-ink">היקף השירות למוסדות</p>
            <p className="mt-1">
              <ServiceValue k="institutionsNote" label="אילו שירותים ניתנים למוסדות (הערכות, הדרכת צוות, מעקב) ובאילו תנאים" />
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="ref-title" className="border-t border-line bg-cream py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <SectionHeading
            id="ref-title"
            title="מה כדאי לצרף להפניה"
            intro={
              <p>
                מידע מסודר מראש מקצר את ההערכה ומשפר את דיוקה. את המסמכים עצמם נעביר בערוץ מאובטח שנתאם, ולא דרך
                טופס האתר.
              </p>
            }
          />
          <div>
            <ul className="divide-y divide-line rounded-[var(--radius-panel)] bg-surface px-7">
              {referral.map((r) => (
                <li key={r} className="py-4">
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/contact?reason=institution">לפנייה מטעם מוסד או צוות</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

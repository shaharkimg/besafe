import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { HomeBento } from "@/components/sections/HomeBento";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container } from "@/components/ui/Container";
import { ServiceValue } from "@/components/ui/ServiceValue";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "הערכת בליעה בבית המטופל: איך זה עובד",
  description:
    "הערכת בליעה קלינית בבית: למה הבית נותן תמונה אמיתית של הארוחה, למי זה מתאים ולמי פחות, איך מתאמים ומה קורה לפני הביקור ואחריו.",
  path: "/home-assessment",
});

const fits = [
  "יציאה מהבית מעייפת, מסובכת או מלחיצה עבור המטופל",
  "רוצים לראות את הארוחה כפי שהיא באמת, עם האוכל, הכלים והאנשים הרגילים",
  "בני המשפחה או המטפלים רוצים להיות שותפים ולשמוע את ההמלצות במקום",
  "אחרי שחרור מבית חולים, כשצריך להתאים המלצות לחיים בבית",
];

const notFit = [
  "מצב חריף או מחמיר במהירות, שמחייב קודם בירור רפואי",
  "צורך לראות את מה שקורה בתוך הלוע, שמחייב FEES או VFSS",
  "חשד לבעיה בוושט, שמחייב בירור אצל רופא",
];

const process = [
  { t: "פנייה", d: "בטלפון, ב-WhatsApp או בטופס. אין צורך לפרט מידע רפואי בפנייה הראשונה." },
  { t: "שיחת היכרות קצרה", d: "נבין יחד מה מדאיג אתכם, נבדוק אם הערכה בבית מתאימה ונתאם מועד." },
  { t: "הכנה", d: "אבקש מסמכים רלוונטיים ורשימת תרופות, ונתאם מה כדאי שיהיה זמין בבית." },
  { t: "הביקור", d: "שיחה, בדיקה, ולפי הצורך התבוננות בארוחה. בקצב של המטופל, בלי לחץ." },
  { t: "המלצות והמשך", d: "נדבר על מה שראיתי ומה הצעד הבא, כולל הפניה לבדיקה נוספת אם יש בה צורך." },
];

export default function HomeAssessmentPage() {
  return (
    <>
      <PageHeader
        title="הערכת בליעה בבית"
        crumbs={[{ name: "הערכה בבית", path: "/home-assessment" }]}
        intro={
          <p>
            הבליעה קורית ליד שולחן המטבח, בכיסא המוכר ובשעה הרגילה. בהערכה בבית אני רואה את הארוחה כפי שהיא באמת,
            ובונה המלצות שאפשר ליישם כבר למחרת.
          </p>
        }
      />

      <section aria-labelledby="why-title" className="py-20 sm:py-24">
        <Container>
          <SectionHeading id="why-title" title="מה הבית מאפשר לראות" />
          <div className="mt-10">
            <HomeBento />
          </div>
        </Container>
      </section>

      <section aria-labelledby="fit-title" className="border-y border-line bg-cream py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="fit-title"
            title="מתי הבית מתאים, ומתי עדיף מקום אחר"
            intro={<p>הערכה בבית היא כלי מצוין, אבל לא פתרון לכל מצב. כשנדרש משהו אחר, אגיד זאת בגלוי.</p>}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-[1.15fr_1fr]">
            <div className="rounded-[var(--radius-panel)] bg-surface p-7 sm:p-9">
              <h3 className="text-[1.4rem]">הבית מתאים במיוחד כאשר</h3>
              <ul className="mt-5 list-disc space-y-3 ps-5 marker:text-sage">
                {fits.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[var(--radius-panel)] border border-line p-7 sm:p-9">
              <h3 className="text-[1.4rem]">כדאי לבחור דרך אחרת כאשר</h3>
              <ul className="mt-5 list-disc space-y-3 ps-5 marker:text-alert">
                {notFit.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="process-title" className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHeading id="process-title" title="איך זה עובד" intro={<p>מהפנייה הראשונה ועד ההמלצות.</p>} />
          <ol className="space-y-8">
            {process.map((p, i) => (
              <li key={p.t} className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-accent-tint font-display text-[1.3rem] font-bold text-accent">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[1.35rem]">{p.t}</h3>
                  <p className="mt-1 text-ink-soft">{p.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="details-title" className="border-t border-line bg-cream py-20 sm:py-24">
        <Container>
          <SectionHeading id="details-title" title="פרטים מעשיים" />
          <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {[
              { k: "areas" as const, t: "אזורי שירות", l: "רשימת יישובים ואזורים" },
              { k: "durationNote" as const, t: "משך הביקור", l: "משך ביקור משוער" },
              { k: "reportNote" as const, t: "סיכום בכתב", l: "האם ומתי נמסר סיכום" },
              { k: "priceNote" as const, t: "עלות", l: "מדיניות מחיר" },
              { k: "referralNote" as const, t: "הפניה וביטוחים", l: "מדיניות הפניה, קופות וביטוחים" },
            ].map((r) => (
              <div key={r.k} className="border-t border-line pt-5">
                <dt className="font-bold">{r.t}</dt>
                <dd className="mt-2 text-ink-soft">
                  <ServiceValue k={r.k} label={r.l} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <CtaBand title="לתאם הערכה בבית" text="נתחיל בשיחת היכרות קצרה, ונבדוק יחד אם הערכה בבית מתאימה לכם." />
    </>
  );
}

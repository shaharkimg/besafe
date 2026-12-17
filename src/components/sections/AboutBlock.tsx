import { site, clinicianDisplayName } from "@/content/site";
import { Missing } from "@/components/ui/Missing";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Principles of the service. These describe HOW the service works (not
 * biographical claims). Marked for the clinician's approval in MISSING_DETAILS.md.
 */
export const approach = [
  {
    title: "קודם מקשיבה",
    body: "לפני כל בדיקה, אני רוצה להבין מה מדאיג אתכם, מה השתנה ומה חשוב למי שאוכל את הארוחה.",
  },
  {
    title: "מסבירה בגובה העיניים",
    body: "מה ראיתי, מה זה אומר ומה עוד לא ידוע. בלי מונחים שלא הוסברו, ובלי להפחיד.",
  },
  {
    title: "שומרת על ההנאה מהאוכל",
    body: "בטיחות חשובה, אבל גם הטעם, ההרגלים והכבוד של האדם. ההמלצות נבנות סביב החיים שלו.",
  },
  {
    title: "כנה לגבי הגבולות",
    body: "כשהערכה בבית לא מספיקה, אומר זאת ואמליץ על הבדיקה או על איש המקצוע המתאים.",
  },
];

function CredList({ title, items, missing }: { title: string; items: readonly string[]; missing: string }) {
  return (
    <div>
      <h3 className="text-[1.15rem] font-bold" style={{ fontFamily: "var(--font-sans)" }}>
        {title}
      </h3>
      {items.length ? (
        <ul className="mt-2 space-y-1.5 text-ink-soft">
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      ) : (
        <div className="mt-2">
          <Missing label={missing} />
        </div>
      )}
    </div>
  );
}

export function AboutBlock({ full = false }: { full?: boolean }) {
  const c = site.clinician;
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <div>
        <PhotoSlot
          src={c.photo?.src}
          alt={c.photo?.alt ?? `${clinicianDisplayName()}, קלינאית תקשורת`}
          brief="תמונה אישית של קלינאית התקשורת: מבט ישיר, אור טבעי, רקע ביתי או ניטרלי. רצוי גם תמונה נוספת בזמן הדרכה."
          ratio="4/5"
          className="max-w-[420px]"
        />
      </div>
      <div>
        <p className="text-[1.05rem] font-bold text-sage-deep">{c.title}</p>
        <p className="mt-1 font-display text-[2rem] leading-tight sm:text-[2.4rem]">
          {c.fullName ?? <Missing label="שם מלא" />}
        </p>
        <div className="mt-5 max-w-[60ch] text-[1.12rem] text-ink-soft">
          {c.personalNote ? <p>{c.personalNote}</p> : <Missing label="פסקה אישית בקולה של הקלינאית: למה בחרה בתחום, מה חשוב לה" block />}
        </div>

        <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {approach.map((a) => (
            <li key={a.title} className="border-t-2 border-sage pt-4">
              <h3 className="text-[1.25rem]">{a.title}</h3>
              <p className="mt-1 text-ink-soft">{a.body}</p>
            </li>
          ))}
        </ul>

        {full ? (
          <div className="mt-10 grid gap-8 rounded-[var(--radius-panel)] border border-line bg-surface p-7 sm:grid-cols-2 sm:p-9">
            <CredList title="השכלה" items={c.education} missing="תארים ומוסדות" />
            <CredList title="הכשרות מקצועיות" items={c.trainings} missing="קורסים והכשרות בתחום הבליעה" />
            <CredList title="ניסיון קליני" items={c.experience} missing="מקומות עבודה ושנות ניסיון" />
            <CredList title="שפות" items={c.languages} missing="שפות טיפול" />
            <CredList title="חברות בארגונים מקצועיים" items={c.memberships} missing="ארגונים מקצועיים, אם יש" />
            <div>
              <h3 className="text-[1.15rem] font-bold" style={{ fontFamily: "var(--font-sans)" }}>
                רישוי
              </h3>
              <p className="mt-2 text-ink-soft">
                רישיון משרד הבריאות: {c.licenseNumber ?? <Missing label="מספר רישיון" />}
              </p>
              <p className="mt-2 text-[0.95rem] text-ink-soft">
                אפשר לאמת רישיון של קלינאי/ת תקשורת ב
                <a
                  href="https://www.gov.il/he/service/licensed-medical-practitioners"
                  className="text-accent underline underline-offset-4"
                  target="_blank"
                  rel="noopener"
                >
                  מאגר בעלי הרישיון של משרד הבריאות
                </a>
                .
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-9">
            <ButtonLink href="/about" variant="secondary">
              הכשרה, ניסיון ורישוי
            </ButtonLink>
          </div>
        )}
      </div>
    </div>
  );
}

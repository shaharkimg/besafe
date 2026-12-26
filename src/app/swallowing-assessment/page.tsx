import Link from "next/link";
import { Check, X } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { AssessmentComparison } from "@/components/sections/AssessmentComparison";
import { CtaBand } from "@/components/sections/CtaBand";
import { EvaluationTimeline } from "@/components/interactive/EvaluationTimeline";
import { Container } from "@/components/ui/Container";
import { SourceRefs } from "@/components/ui/SourceRefs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "מהי הערכת בליעה קלינית? שלבים, מטרות ומגבלות",
  description:
    "הסבר מלא על הערכת בליעה קלינית למבוגרים: למי היא מתאימה, מה קורה בה שלב אחרי שלב, מה מקבלים בסופה, ומה ההבדל בינה לבין FEES ו-VFSS.",
  path: "/swallowing-assessment",
});

const forWhom = [
  "מבוגרים שמשתעלים או מכחכחים בזמן אכילה או שתייה",
  "אנשים אחרי אירוע מוחי, אשפוז ממושך או הנשמה",
  "אנשים עם פרקינסון, דמנציה או מחלה נוירולוגית אחרת",
  "מי שירד במשקל, אוכל ושותה פחות או נמנע ממאכלים",
  "מי שחוזרים אצלו זיהומים בדרכי הנשימה",
  "משפחות וצוותים שרוצים לבדוק אם המלצות קיימות עדיין מתאימות",
];

const can = [
  "לזהות סימנים לקושי בבליעה ולהבין מה עשוי לגרום להם",
  "לראות את האכילה בסביבה האמיתית ובקצב הרגיל",
  "לבנות המלצות אישיות ומעשיות לאדם ולמשפחה",
  "להחליט אם צריך בדיקה מכשירית או בירור רפואי נוסף",
];

const cannot = [
  "לראות מה קורה בתוך הלוע והגרון בזמן הבליעה",
  "לשלול אספירציה שקטה, שאינה נראית מבחוץ",
  "להחליף בירור רפואי כשיש חשד לבעיה בוושט או למצב חריף",
];

export default function SwallowingAssessmentPage() {
  return (
    <>
      <PageHeader
        title="מהי הערכת בליעה קלינית?"
        crumbs={[{ name: "מהי הערכת בליעה", path: "/swallowing-assessment" }]}
        intro={
          <p>
            הערכה מקצועית של קלינאית תקשורת שבודקת איך אדם אוכל, שותה ובולע, מה עשוי להקשות עליו ומה יכול לעזור.
            היא אינה פולשנית, מתבצעת בקצב של המטופל, ומסתיימת בהמלצות שמותאמות לו ולשגרה שלו.
          </p>
        }
      />

      <section aria-labelledby="who-title" className="py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <SectionHeading
            id="who-title"
            title="למי ההערכה מתאימה"
            intro={
              <p>
                אין צורך לחכות למצב קשה. הערכה יכולה להתאים גם כשיש רק שאלה או תחושה שמשהו השתנה בארוחות.
              </p>
            }
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {forWhom.map((f) => (
              <li key={f} className="rounded-[var(--radius-panel)] border border-line bg-surface p-5 text-[1.05rem]">
                {f}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="steps-title" className="border-y border-line bg-cream py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="steps-title"
              title="מה קורה בהערכה, שלב אחרי שלב"
              intro={
                <p>
                  סדר השלבים יכול להשתנות לפי המצב. ההתבוננות באכילה ובשתייה נעשית רק כשהיא בטוחה ומתאימה, ולפי
                  שיקול דעת מקצועי.
                </p>
              }
            />
          </div>
          <EvaluationTimeline />
        </Container>
      </section>

      <section aria-labelledby="limits-title" className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="limits-title"
            title="מה הערכה קלינית יכולה לתת, ומה לא"
            intro={<p>חשוב לי שתדעו מראש גם מה ההערכה אינה יכולה לעשות. כך קל יותר להבין את ההמלצות.</p>}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-[1.15fr_1fr]">
            <div className="rounded-[var(--radius-panel)] bg-sage-tint p-7 sm:p-9">
              <h3 className="text-[1.45rem]">היא יכולה</h3>
              <ul className="mt-5 space-y-3">
                {can.map((c) => (
                  <li key={c} className="flex gap-3">
                    <Check size={22} weight="bold" aria-hidden="true" className="mt-1 shrink-0 text-sage-deep" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[var(--radius-panel)] border border-line bg-surface p-7 sm:p-9">
              <h3 className="text-[1.45rem]">היא לא יכולה</h3>
              <ul className="mt-5 space-y-3">
                {cannot.map((c) => (
                  <li key={c} className="flex gap-3">
                    <X size={22} weight="bold" aria-hidden="true" className="mt-1 shrink-0 text-alert" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <SourceRefs ids={["asha-adult-dysphagia", "asha-screening", "ramsey-2005"]} className="mt-6" />
        </Container>
      </section>

      <section aria-labelledby="compare-title" className="border-t border-line py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="compare-title"
            title="הערכה קלינית, FEES ו-VFSS"
            intro={
              <p>
                שלוש דרכים להסתכל על הבליעה, שמשלימות זו את זו. הסבר מפורט במאמר{" "}
                <Link href="/articles/types-of-swallowing-assessments" className="font-semibold text-accent underline underline-offset-4">
                  על ההבדלים בין סוגי ההערכות
                </Link>
                .
              </p>
            }
          />
          <div className="mt-10">
            <AssessmentComparison />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

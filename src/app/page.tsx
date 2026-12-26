import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { Hero } from "@/components/sections/Hero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { HomeBento } from "@/components/sections/HomeBento";
import { AssessmentComparison } from "@/components/sections/AssessmentComparison";
import { AboutBlock } from "@/components/sections/AboutBlock";
import { ArticlesPreview } from "@/components/sections/ArticlesPreview";
import { FaqList } from "@/components/sections/FaqList";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { SignsExplorer } from "@/components/interactive/SignsExplorer";
import { DidYouKnow } from "@/components/interactive/DidYouKnow";
import { SwallowStory } from "@/components/interactive/SwallowStory";
import { Questionnaire } from "@/components/interactive/Questionnaire";
import { MythOrFact } from "@/components/interactive/MythOrFact";
import { Scenarios } from "@/components/interactive/Scenarios";
import { EvaluationTimeline } from "@/components/interactive/EvaluationTimeline";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "הערכת בליעה למבוגרים בבית | קלינאית תקשורת",
  description:
    "שיעול בזמן אכילה או שתייה, ארוחות שהתארכו או ויתור על מאכלים אהובים? מידע מקצועי על קשיי בליעה, שאלון מודעות והערכת בליעה קלינית בבית המטופל.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* 1. Recognition */}
      <section aria-labelledby="signs-title" className="border-t border-line bg-cream py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="signs-title"
            title="האם זה מוכר לכם?"
            intro={
              <p>
                קשיי בליעה לא תמיד נראים כמו שאנחנו מדמיינים. לפעמים הם מסתתרים בשינויים קטנים ליד שולחן
                האוכל. בחרו מצב כדי לקרוא מה הוא עשוי לספר.
              </p>
            }
          />
          <div className="mt-12">
            <SignsExplorer />
          </div>
          <p className="mt-10 max-w-[70ch] text-[1rem] text-ink-soft">
            סימנים אלה <strong className="text-ink">עשויים</strong> להיות קשורים לקשיי בליעה, אבל אף אחד מהם
            אינו מעיד על כך בוודאות בפני עצמו. מה שחשוב הוא התמונה הכוללת: כמה פעמים זה קורה, ממתי, ומה עוד
            השתנה.
          </p>
        </Container>
      </section>

      {/* 2. Did you know */}
      <section aria-labelledby="dyk-title" className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="dyk-title"
            title="הידעתם?"
            intro={<p>שמונה שאלות על בליעה שהתשובות להן מפתיעות לא מעט אנשים. נסו לנחש לפני שאתם פותחים.</p>}
          />
          <div className="mt-12">
            <DidYouKnow />
          </div>
        </Container>
      </section>

      {/* 3. How swallowing works */}
      <section id="swallow" aria-labelledby="story-title" className="border-y border-line bg-bg pt-20 sm:pt-28">
        <Container>
          <SectionHeading
            id="story-title"
            eyebrow="שנייה אחת, עשרות שרירים"
            title="מה קורה בגרון בזמן שאנחנו בולעים?"
            intro={
              <p>
                גללו לאט. האיור משתנה בכל שלב ומראה איך הגוף מעביר מזון אל הוושט ומגן על הריאות, ומה קורה כשהתזמון
                משתבש.
              </p>
            }
          />
          <div className="mt-6">
            <SwallowStory />
          </div>
        </Container>
      </section>

      {/* 4. Questionnaire */}
      <section id="check" aria-labelledby="check-title" className="bg-accent-tint py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="check-title"
            className="mx-auto text-center"
            title="האם כדאי לשקול הערכת בליעה?"
            intro={
              <p className="mx-auto">
                כמה שאלות קצרות על מה ששמתם לב אליו, עבורכם או עבור בן משפחה. בסוף תקבלו סיכום והכוונה כללית,
                בלי ציון ובלי אבחנה.
              </p>
            }
          />
          <div className="mt-12 rounded-[var(--radius-panel)] bg-bg p-6 sm:p-10">
            <Questionnaire />
          </div>
        </Container>
      </section>

      {/* 5. Myths */}
      <section aria-labelledby="myths-title" className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="myths-title"
              title="מיתוס או עובדה?"
              intro={
                <p>
                  על בליעה מסתובבות לא מעט אמונות שנשמעות הגיוניות. חלקן נכונות, וחלקן עלולות לגרום לנו לפספס
                  סימן חשוב. מה אתם חושבים?
                </p>
              }
            />
          </div>
          <MythOrFact />
        </Container>
      </section>

      {/* 6. Scenarios */}
      <section aria-labelledby="stories-title" className="border-t border-line bg-cream py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="stories-title"
            title="סיפורים מהחיים"
            intro={
              <p>
                התרחישים הבאים נכתבו להמחשה בלבד ואינם סיפורים של מטופלים אמיתיים. הם מבוססים על מצבים נפוצים
                שמשפחות מתארות.
              </p>
            }
          />
          <div className="mt-10">
            <Scenarios />
          </div>
        </Container>
      </section>

      {/* 7. What is an assessment */}
      <section aria-labelledby="eval-title" className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <SectionHeading
                id="eval-title"
                eyebrow="בלי הפתעות"
                title="מה קורה בהערכת בליעה?"
                intro={
                  <p>
                    הערכת בליעה קלינית היא מפגש רגוע, לא פולשני, שמתבצע בקצב של המטופל. כך הוא נראה, שלב אחרי
                    שלב.
                  </p>
                }
              />
              <div className="mt-8 hidden lg:block">
                <ButtonLink href="/swallowing-assessment" variant="secondary">
                  הסבר מלא על ההערכה
                  <ArrowLeft size={20} aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
            <EvaluationTimeline />
          </div>

          <div className="mt-20">
            <h3 className="max-w-[30ch] text-[1.8rem] sm:text-[2.2rem]">הערכה קלינית, FEES או VFSS: מה ההבדל?</h3>
            <p className="mt-3 max-w-[62ch] text-ink-soft">
              יש יותר מדרך אחת לבדוק בליעה. כל אחת רואה דברים אחרים, ולכל אחת יש גבולות.
            </p>
            <div className="mt-8">
              <AssessmentComparison />
            </div>
          </div>
        </Container>
      </section>

      {/* 8. Home advantages */}
      <section aria-labelledby="home-title" className="border-t border-line bg-cream py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="home-title"
            title="למה דווקא בבית?"
            intro={<p>בליעה לא קורית במעבדה. היא קורית ליד שולחן המטבח, בכיסא המוכר ובשעה הרגילה של הארוחה.</p>}
          />
          <div className="mt-12">
            <HomeBento />
          </div>
          <p className="mt-8 max-w-[70ch] text-ink-soft">
            הערכה בבית אינה מתאימה לכל מצב ואינה מחליפה בדיקות אחרות. כשנדרשת בדיקה מכשירית או בירור רפואי
            נוסף, אמליץ על כך ואסביר איפה ואיך.{" "}
            <Link href="/home-assessment" className="font-semibold text-accent underline underline-offset-4">
              עוד על הערכה בבית
            </Link>
          </p>
        </Container>
      </section>

      {/* 9. About */}
      <section aria-labelledby="about-title" className="py-20 sm:py-28">
        <Container>
          <h2 id="about-title" className="sr-only">
            היכרות עם קלינאית התקשורת
          </h2>
          <Reveal>
            <AboutBlock />
          </Reveal>
        </Container>
      </section>

      {/* 10. Knowledge center */}
      <section aria-labelledby="kb-title" className="border-t border-line py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="kb-title"
            title="מרכז ידע"
            intro={<p>מאמרים קצרים ומבוססים, בשפה פשוטה, על בליעה בגיל המבוגר ועל מה שכדאי לדעת.</p>}
          />
          <div className="mt-12">
            <ArticlesPreview />
          </div>
        </Container>
      </section>

      {/* 11. FAQ */}
      <section aria-labelledby="faq-title" className="bg-cream py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <SectionHeading id="faq-title" title="שאלות נפוצות" />
            <Link href="/faq" className="mt-6 inline-block font-bold text-accent underline underline-offset-[6px]">
              לכל השאלות
            </Link>
          </div>
          <FaqList featuredOnly />
        </Container>
      </section>

      {/* 12. Contact */}
      <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="contact-title"
            eyebrow="יצירת קשר"
            title="בואו נברר יחד"
            intro={<p>אפשר להתקשר, לשלוח הודעה או להשאיר פרטים. גם אם אתם רק מתלבטים, אשמח לשיחה קצרה.</p>}
          />
          <div className="mt-12">
            <ContactBlock />
          </div>
        </Container>
      </section>
    </>
  );
}

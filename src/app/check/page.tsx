import { ShieldCheck } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/sections/PageHeader";
import { Questionnaire } from "@/components/interactive/Questionnaire";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "האם כדאי לשקול הערכת בליעה? שאלון מודעות",
  description:
    "שאלון קצר ואנונימי שעוזר לסדר את מה ששמתם לב אליו בארוחות, ומכוון לצעד הבא. אינו אבחון, אינו נותן ציון ואינו שומר את התשובות.",
  path: "/check",
});

export default function CheckPage() {
  return (
    <>
      <PageHeader
        title="האם כדאי לשקול הערכת בליעה?"
        crumbs={[{ name: "השאלון", path: "/check" }]}
        intro={
          <p>
            כמה שאלות על מה ששמתם לב אליו, עבורכם או עבור בן משפחה. בסוף תקבלו סיכום והכוונה כללית לצעד הבא.
          </p>
        }
      >
        <ul className="mt-8 grid max-w-[60rem] gap-3 text-[1rem] sm:grid-cols-3">
          {[
            "זה אינו אבחון ואינו נותן ציון או אחוז סיכון",
            "השאלון אינו מבקש שם, טלפון או פרט מזהה אחר",
            "התשובות נשארות בדפדפן שלכם בלבד ונמחקות כשתסגרו את הדף",
          ].map((t) => (
            <li key={t} className="flex gap-2.5">
              <ShieldCheck size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-sage-deep" />
              {t}
            </li>
          ))}
        </ul>
      </PageHeader>
      <section aria-label="שאלון" className="py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-[56rem] rounded-[var(--radius-panel)] border border-line bg-surface p-6 sm:p-10">
            <Questionnaire />
          </div>
        </Container>
      </section>
    </>
  );
}

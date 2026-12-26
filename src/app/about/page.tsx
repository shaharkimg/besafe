import { PageHeader } from "@/components/sections/PageHeader";
import { AboutBlock } from "@/components/sections/AboutBlock";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "אודות: קלינאית תקשורת להערכות בליעה בבית",
  description: "היכרות עם קלינאית התקשורת: הגישה, ההכשרה, הניסיון והרישוי, ואיך היא עובדת עם מטופלים ומשפחות.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="נעים להכיר"
        crumbs={[{ name: "אודות", path: "/about" }]}
        intro={<p>מי תגיע אליכם הביתה, איך אני עובדת ומה חשוב לי בכל הערכה.</p>}
      />
      <section aria-label="אודות הקלינאית" className="py-20 sm:py-24">
        <Container>
          <AboutBlock full />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}

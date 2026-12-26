import { PageHeader } from "@/components/sections/PageHeader";
import { UrgentPanel } from "@/components/sections/UrgentPanel";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "מתי פונים מיד לעזרה רפואית",
  description:
    "סימנים שמחייבים התקשרות מיידית למד״א 101 או פנייה דחופה לרופא, כמו חנק, קושי בנשימה או סימני שבץ. טופס האתר אינו מיועד למצבי חירום.",
  path: "/urgent",
});

export default function UrgentPage() {
  return (
    <>
      <PageHeader
        title="מתי פונים מיד לעזרה רפואית"
        crumbs={[{ name: "מצבים דחופים", path: "/urgent" }]}
        intro={
          <p>
            האתר והטופס אינם מיועדים למצבי חירום, ואינם נבדקים בזמן אמת. אם אחד המצבים הבאים קורה עכשיו, אל תחכו
            ואל תמלאו טופס.
          </p>
        }
      />
      <section aria-label="מצבים דחופים" className="py-14 sm:py-20">
        <Container>
          <UrgentPanel />
          <p className="mt-8 max-w-[68ch] text-ink-soft">
            הרשימה אינה ממצה. אם משהו נראה לכם חמור, חריג או מפחיד, סמכו על תחושתכם ופנו לעזרה רפואית.
          </p>
        </Container>
      </section>
    </>
  );
}

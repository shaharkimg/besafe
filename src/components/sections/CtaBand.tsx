import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cta } from "@/components/layout/nav";

/** Closing call to action used at the bottom of inner pages. */
export function CtaBand({
  title = "רוצים לברר אם הערכה מתאימה?",
  text = "אפשר להתחיל בשאלון קצר, או לפנות ישירות לשיחת היכרות. גם התלבטות היא סיבה טובה לשיחה.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-label="יצירת קשר" className="no-print py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 rounded-[var(--radius-panel)] bg-sage-deep p-8 text-bg sm:p-12 lg:grid-cols-[minmax(0,1.2fr)_auto] lg:items-center">
          <div>
            <h2 className="text-[1.9rem] leading-tight text-bg sm:text-[2.3rem]">{title}</h2>
            <p className="mt-3 max-w-[56ch] text-[1.1rem] opacity-90">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={cta.schedule.href} variant="primary" className="!bg-bg !text-sage-deep hover:!bg-cream">
              {cta.schedule.label}
            </ButtonLink>
            <ButtonLink href={cta.check.href} variant="quiet" className="!text-bg underline underline-offset-[6px]">
              {cta.check.label}
              <ArrowLeft size={20} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

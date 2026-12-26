import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="max-w-[44rem]">
        <p className="font-bold text-sage-deep">שגיאה 404</p>
        <h1 className="mt-3 text-[2.4rem] leading-tight sm:text-[3rem]">העמוד הזה לא נמצא</h1>
        <p className="mt-5 text-[1.15rem] text-ink-soft">
          ייתכן שהקישור השתנה או שהעמוד הוסר. אפשר לחזור לעמוד הבית, או לבחור אחד מהעמודים הבאים.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">לעמוד הבית</ButtonLink>
          <ButtonLink href="/articles" variant="secondary">
            למרכז הידע
          </ButtonLink>
        </div>
        <p className="mt-10 text-ink-soft">
          במצב חירום התקשרו מיד למד״א, 101.{" "}
          <Link href="/urgent" className="text-accent underline underline-offset-4">
            מתי פונים מיד לעזרה
          </Link>
        </p>
      </Container>
    </section>
  );
}

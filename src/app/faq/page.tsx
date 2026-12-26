import { PageHeader } from "@/components/sections/PageHeader";
import { FaqList, faqJsonLd } from "@/components/sections/FaqList";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container } from "@/components/ui/Container";
import { JsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "שאלות נפוצות על הערכת בליעה בבית",
  description:
    "תשובות לשאלות הנפוצות על הערכת בליעה בבית: כמה זמן היא נמשכת, איך מתכוננים, האם בני משפחה יכולים להשתתף, מה ההבדל מ-FEES ו-VFSS ועוד.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <PageHeader
        title="שאלות נפוצות"
        crumbs={[{ name: "שאלות נפוצות", path: "/faq" }]}
        intro={<p>לא מצאתם תשובה? אפשר תמיד לשאול ישירות.</p>}
      />
      <section aria-label="שאלות ותשובות" className="py-14 sm:py-20">
        <Container className="max-w-[60rem]">
          <FaqList />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}

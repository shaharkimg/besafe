import { PageHeader } from "@/components/sections/PageHeader";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Container } from "@/components/ui/Container";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "יצירת קשר ותיאום הערכת בליעה בבית",
  description:
    "לתיאום הערכת בליעה בבית או לשאלה לקלינאית תקשורת: טלפון, WhatsApp או טופס קצר. בלי צורך בפרטים רפואיים בפנייה הראשונה.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="בואו נברר יחד"
        crumbs={[{ name: "יצירת קשר", path: "/contact" }]}
        intro={
          <p>
            אפשר להתקשר, לשלוח הודעה או להשאיר פרטים. גם אם אתם רק מתלבטים, שיחה קצרה מספיקה לפעמים כדי להבין מה
            הצעד הנכון.
          </p>
        }
      />
      <section aria-label="פרטי התקשרות וטופס" className="py-16 sm:py-20">
        <Container>
          <ContactBlock />
        </Container>
      </section>
    </>
  );
}

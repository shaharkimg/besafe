import Link from "next/link";
import { Siren } from "@phosphor-icons/react/ssr";
import { site, emergency } from "@/content/site";
import { Logo } from "./Logo";
import { mainNav } from "./nav";

export function Footer() {
  const year = 2026;
  return (
    <footer className="mt-24 border-t border-line bg-cream">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div className="space-y-5">
            <Logo />
            <p className="max-w-[42ch] text-ink-soft">
              מידע על קשיי בליעה והערכות בליעה קליניות למבוגרים, בבית המטופל. המידע באתר אינו מחליף הערכה
              קלינית או ייעוץ רפואי אישי.
            </p>
            <div className="flex items-start gap-3 rounded-[var(--radius-panel)] border border-alert/30 bg-alert-tint p-4 text-[0.95rem]">
              <Siren size={24} className="mt-0.5 shrink-0 text-alert" aria-hidden="true" />
              <p>
                <strong>במצב חירום</strong> (חנק, קושי בנשימה, סימני שבץ) התקשרו מיד ל{emergency.service}:{" "}
                <a href={`tel:${emergency.number}`} className="font-bold underline underline-offset-4">
                  {emergency.number}
                </a>
                .{" "}
                <Link href="/urgent" className="underline underline-offset-4">
                  מתי לפנות בדחיפות?
                </Link>
              </p>
            </div>
          </div>

          <nav aria-label="ניווט בתחתית העמוד">
            <p className="mb-4 font-display text-lg font-semibold">באתר</p>
            <ul className="space-y-2.5">
              {mainNav.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="text-ink-soft hover:text-accent hover:underline">
                    {i.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-ink-soft hover:text-accent hover:underline">
                  יצירת קשר
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="מידע משפטי ומקצועי">
            <p className="mb-4 font-display text-lg font-semibold">מידע נוסף</p>
            <ul className="space-y-2.5">
              {[
                { href: "/institutions", label: "לבתי אבות ולמסגרות" },
                { href: "/urgent", label: "מצבים דחופים" },
                { href: "/sources", label: "מקורות מקצועיים" },
                { href: "/disclaimer", label: "הבהרה רפואית" },
                { href: "/privacy", label: "מדיניות פרטיות" },
                { href: "/accessibility", label: "הצהרת נגישות" },
              ].map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="text-ink-soft hover:text-accent hover:underline">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-[0.9rem] text-ink-soft sm:flex-row sm:justify-between">
          <p>
            © {year} {site.brandName}
          </p>
          <p>
            התוכן הקליני עודכן לאחרונה:{" "}
            <time dateTime={site.contentReviewedAt}>
              {new Date(site.contentReviewedAt).toLocaleDateString("he-IL", { day: "numeric", month: "long", year: "numeric" })}
            </time>
          </p>
        </div>
      </div>
    </footer>
  );
}

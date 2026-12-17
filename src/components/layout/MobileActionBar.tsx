import Link from "next/link";
import { Phone, WhatsappLogo, CalendarCheck } from "@phosphor-icons/react/ssr";
import { telHref, whatsappHref } from "@/content/site";
import { cta } from "./nav";

/**
 * Fixed contact bar on small screens. The page reserves matching bottom
 * padding (see layout) so it never hides content.
 */
export function MobileActionBar() {
  const tel = telHref();
  const wa = whatsappHref("שלום, אשמח לשמוע על הערכת בליעה בבית.");
  const item =
    "flex min-h-[3.5rem] flex-1 flex-col items-center justify-center gap-0.5 text-[0.85rem] font-semibold";
  return (
    <nav
      aria-label="יצירת קשר מהירה"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="flex items-stretch gap-1 px-2 py-1.5">
        {tel && (
          <a href={tel} className={`${item} rounded-xl text-ink`} data-track="call">
            <Phone size={22} aria-hidden="true" />
            התקשרו
          </a>
        )}
        {wa && (
          <a href={wa} className={`${item} rounded-xl text-ink`} target="_blank" rel="noopener" data-track="whatsapp">
            <WhatsappLogo size={22} aria-hidden="true" />
            WhatsApp
          </a>
        )}
        <Link href={cta.schedule.href} className={`${item} flex-[1.6] rounded-full bg-accent text-accent-ink`}>
          <CalendarCheck size={22} aria-hidden="true" />
          {cta.schedule.label}
        </Link>
      </div>
    </nav>
  );
}

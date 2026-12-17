import { Phone, WhatsappLogo, Envelope, MapPin, Clock, Siren } from "@phosphor-icons/react/ssr";
import { site, telHref, whatsappHref, emergency } from "@/content/site";
import { Missing } from "@/components/ui/Missing";
import { ContactForm } from "@/components/interactive/ContactForm";

function Row({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 py-4">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-sage-tint text-sage-deep">{icon}</span>
      <div>
        <p className="font-bold">{title}</p>
        <div className="text-ink-soft">{children}</div>
      </div>
    </div>
  );
}

export function ContactBlock() {
  const c = site.contact;
  const tel = telHref();
  const wa = whatsappHref("שלום, אשמח לשמוע על הערכת בליעה בבית.");
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-14">
      <div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          {tel ? (
            <a href={tel} data-track="call" className="flex min-h-[4rem] items-center gap-3 rounded-[var(--radius-panel)] bg-accent px-6 text-[1.15rem] font-bold text-accent-ink hover:bg-accent-hover">
              <Phone size={26} aria-hidden="true" />
              <span>
                שיחת טלפון <span dir="ltr" className="font-semibold">{c.phoneDisplay}</span>
              </span>
            </a>
          ) : (
            <Missing label="מספר טלפון" block />
          )}
          {wa ? (
            <a href={wa} target="_blank" rel="noopener" data-track="whatsapp" className="flex min-h-[4rem] items-center gap-3 rounded-[var(--radius-panel)] border-2 border-accent px-6 text-[1.15rem] font-bold text-accent hover:bg-accent-tint">
              <WhatsappLogo size={26} aria-hidden="true" />
              הודעת WhatsApp
            </a>
          ) : (
            <Missing label="מספר WhatsApp" block />
          )}
        </div>

        <div className="mt-6 divide-y divide-line">
          <Row icon={<MapPin size={22} aria-hidden="true" />} title="אזורי שירות">
            {site.service.areas.length ? site.service.areas.join(", ") : <Missing label="רשימת יישובים ואזורים" />}
          </Row>
          <Row icon={<Clock size={22} aria-hidden="true" />} title="זמינות">
            {c.hours ?? <Missing label="ימים ושעות" />}
            {c.responseTime && <p>{c.responseTime}</p>}
          </Row>
          <Row icon={<Envelope size={22} aria-hidden="true" />} title="דוא״ל">
            {c.email ? (
              <a href={`mailto:${c.email}`} className="underline underline-offset-4" dir="ltr">
                {c.email}
              </a>
            ) : (
              <Missing label="כתובת דוא״ל" />
            )}
          </Row>
        </div>

        <div className="mt-6 flex gap-3 rounded-[var(--radius-panel)] border-2 border-alert/40 bg-alert-tint p-5">
          <Siren size={26} weight="fill" className="mt-0.5 shrink-0 text-alert" aria-hidden="true" />
          <p>
            <strong>זה לא ערוץ לחירום.</strong> בחנק, קושי בנשימה או סימני שבץ התקשרו מיד ל{emergency.service}:{" "}
            <a href={`tel:${emergency.number}`} className="font-bold underline underline-offset-4">
              {emergency.number}
            </a>
          </p>
        </div>
      </div>

      <div className="rounded-[var(--radius-panel)] border border-line bg-surface p-6 sm:p-9">
        <h3 className="mb-6 text-[1.7rem]">השאירו פרטים ואחזור אליכם</h3>
        <ContactForm />
      </div>
    </div>
  );
}

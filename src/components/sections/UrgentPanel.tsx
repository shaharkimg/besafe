import Link from "next/link";
import { Siren, Stethoscope } from "@phosphor-icons/react/ssr";
import { urgentNow, urgentSoon } from "@/content/clinical";
import { emergency } from "@/content/site";

export function UrgentPanel({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-[1.1fr_1fr]">
      <div className="rounded-[var(--radius-panel)] border-2 border-alert bg-alert-tint p-6 sm:p-8">
        <p className="flex items-center gap-2.5 text-[1.3rem] font-bold text-alert">
          <Siren size={28} weight="fill" aria-hidden="true" />
          התקשרו מיד ל{emergency.service}: {emergency.number}
        </p>
        <ul className="mt-4 space-y-2 text-ink">
          {urgentNow.map((u) => (
            <li key={u} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-alert" />
              {u}
            </li>
          ))}
        </ul>
        <a
          href={`tel:${emergency.number}`}
          className="mt-6 inline-flex min-h-[3.25rem] items-center rounded-full bg-alert px-7 text-[1.1rem] font-bold text-bg"
        >
          חיוג ל-{emergency.number}
        </a>
      </div>
      <div className="rounded-[var(--radius-panel)] border border-line bg-surface p-6 sm:p-8">
        <p className="flex items-center gap-2.5 text-[1.3rem] font-bold">
          <Stethoscope size={28} aria-hidden="true" className="text-accent" />
          פנו לרופא/ה או למיון בהקדם
        </p>
        <ul className="mt-4 space-y-2 text-ink-soft">
          {urgentSoon.map((u) => (
            <li key={u} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-sage" />
              {u}
            </li>
          ))}
        </ul>
        {compact && (
          <Link href="/urgent" className="mt-5 inline-block font-bold text-accent underline underline-offset-4">
            הסבר מלא על מצבים דחופים
          </Link>
        )}
      </div>
    </div>
  );
}

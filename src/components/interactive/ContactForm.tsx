"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle, CircleNotch, PaperPlaneTilt, WarningCircle } from "@phosphor-icons/react";
import { contactSchema, reasons, type Reason } from "@/lib/contact-schema";
import { buttonClass } from "@/components/ui/Button";
import { track } from "@/lib/track";

type Errors = Partial<Record<string, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 block w-full rounded-[var(--radius-field)] border-2 border-line bg-surface px-4 py-3 text-[1.05rem] text-ink placeholder:text-ink-soft/80 focus:border-accent focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 aria-[invalid=true]:border-alert";

export function ContactForm() {
  const [reason, setReason] = useState<Reason>("schedule");
  const [preferred, setPreferred] = useState<"phone" | "whatsapp">("phone");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const startedAt = useRef<number>(0);
  const successRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    const r = new URLSearchParams(window.location.search).get("reason");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read preset from URL once on mount
    if (r && reasons.some((x) => x.value === r)) setReason(r as Reason);
  }, []);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      reason,
      preferred,
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      area: String(fd.get("area") ?? ""),
      organization: String(fd.get("organization") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
      startedAt: startedAt.current,
    };
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const fe = parsed.error.flatten().fieldErrors as Record<string, string[] | undefined>;
      const next: Errors = {};
      for (const k of Object.keys(fe)) next[k] = fe[k]?.[0];
      setErrors(next);
      const firstKey = ["name", "phone", "message", "consent"].find((k) => next[k]);
      if (firstKey) (formRef.current?.querySelector(`[name="${firstKey}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        track("contact_form_submitted");
      } else {
        setStatus("error");
        setServerMsg(
          json.error === "rate_limited"
            ? "נשלחו כמה פניות בזמן קצר. נסו שוב בעוד כמה דקות, או התקשרו."
            : json.error === "not_configured"
              ? "הטופס עדיין אינו מחובר. בינתיים אפשר ליצור קשר בטלפון או ב-WhatsApp."
              : "משהו השתבש בשליחה. נסו שוב, או צרו קשר בטלפון.",
        );
      }
    } catch {
      setStatus("error");
      setServerMsg("אין חיבור כרגע. בדקו את החיבור לאינטרנט ונסו שוב.");
    }
  }

  if (status === "sent") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-[var(--radius-panel)] border-2 border-accent bg-accent-tint p-8 outline-none"
      >
        <p className="flex items-center gap-3 font-display text-[1.8rem]">
          <CheckCircle size={32} weight="fill" className="text-accent" aria-hidden="true" />
          הפנייה התקבלה, תודה.
        </p>
        <p className="mt-2 text-ink">
          אחזור אליכם {preferred === "whatsapp" ? "בהודעת WhatsApp" : "בטלפון"} בהקדם האפשרי. אם המצב משתנה
          ומופיע קושי בנשימה, אל תחכו: התקשרו ל-101.
        </p>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.95rem] font-semibold text-alert">
        <WarningCircle size={18} aria-hidden="true" />
        {errors[k]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby="form-note">
      <fieldset>
        <legend className="text-[1.1rem] font-bold">במה אפשר לעזור?</legend>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {reasons.map((r) => (
            <label
              key={r.value}
              className={`flex min-h-[3.5rem] cursor-pointer items-center gap-3 rounded-[var(--radius-field)] border-2 px-4 py-2.5 transition-colors ${
                reason === r.value ? "border-accent bg-accent-tint" : "border-line bg-surface hover:border-ink/30"
              }`}
            >
              <input
                type="radio"
                name="reason"
                value={r.value}
                checked={reason === r.value}
                onChange={() => setReason(r.value)}
                className="size-5 shrink-0 accent-[var(--accent)]"
              />
              <span className="font-semibold">{r.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="font-bold">
            שם <span className="font-normal text-ink-soft">(חובה)</span>
          </label>
          <input
            id="cf-name"
            name="name"
            autoComplete="name"
            className={field}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            required
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor="cf-phone" className="font-bold">
            טלפון <span className="font-normal text-ink-soft">(חובה)</span>
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            className={`${field} text-right`}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            required
          />
          {err("phone")}
        </div>
      </div>

      <fieldset>
        <legend className="font-bold">איך נוח שאחזור אליכם?</legend>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {[
            { v: "phone" as const, label: "שיחת טלפון" },
            { v: "whatsapp" as const, label: "הודעת WhatsApp" },
          ].map((o) => (
            <label
              key={o.v}
              className={`inline-flex min-h-[3rem] cursor-pointer items-center gap-2.5 rounded-full border-2 px-5 font-semibold transition-colors ${
                preferred === o.v ? "border-accent bg-accent-tint" : "border-line bg-surface hover:border-ink/30"
              }`}
            >
              <input
                type="radio"
                name="preferred"
                checked={preferred === o.v}
                onChange={() => setPreferred(o.v)}
                className="size-5 accent-[var(--accent)]"
              />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-area" className="font-bold">
            יישוב <span className="font-normal text-ink-soft">(לא חובה)</span>
          </label>
          <input id="cf-area" name="area" autoComplete="address-level2" className={field} />
        </div>
        {reason === "institution" && (
          <div>
            <label htmlFor="cf-org" className="font-bold">
              שם המוסד או המסגרת
            </label>
            <input id="cf-org" name="organization" autoComplete="organization" className={field} />
          </div>
        )}
      </div>

      <div>
        <label htmlFor="cf-message" className="font-bold">
          כמה מילים על הפנייה <span className="font-normal text-ink-soft">(לא חובה)</span>
        </label>
        <p id="cf-message-hint" className="mt-1 text-[0.95rem] text-ink-soft">
          אין צורך לפרט מידע רפואי. את הפרטים נעבור יחד בשיחה.
        </p>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          maxLength={600}
          className={field}
          aria-describedby={`cf-message-hint${errors.message ? " message-error" : ""}`}
          aria-invalid={!!errors.message}
        />
        {err("message")}
      </div>

      {/* Honeypot: hidden from people, tempting for bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-website">אתר אינטרנט</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            className="mt-1 size-5 shrink-0 accent-[var(--accent)]"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />
          <span>
            אני מאשר/ת שהפרטים ישמשו רק לצורך חזרה אליי בנוגע לפנייה, בהתאם ל
            <Link href="/privacy" className="font-semibold text-accent underline underline-offset-4">
              מדיניות הפרטיות
            </Link>
            .
          </span>
        </label>
        {err("consent")}
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-[var(--radius-field)] border-2 border-alert bg-alert-tint px-4 py-3 font-semibold text-alert">
          {serverMsg}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className={buttonClass("primary")}>
          {status === "sending" ? (
            <>
              <CircleNotch size={20} className="animate-spin" aria-hidden="true" />
              שולח...
            </>
          ) : (
            <>
              <PaperPlaneTilt size={20} aria-hidden="true" />
              שליחת הפנייה
            </>
          )}
        </button>
        <p id="form-note" className="text-[0.92rem] text-ink-soft">
          הטופס אינו מיועד למצבי חירום. בחירום חייגו 101.
        </p>
      </div>
    </form>
  );
}

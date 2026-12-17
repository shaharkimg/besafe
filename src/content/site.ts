/**
 * Central site configuration.
 * ------------------------------------------------------------------
 * Everything the clinician may want to change lives here: name,
 * credentials, contact details, service areas, pricing wording.
 *
 * RULE: never invent facts. A field left as `null` renders on the site
 * as a clearly-marked "להשלמה" placeholder (see <Missing/>), and is
 * listed in MISSING_DETAILS.md. Fill the value here and it appears
 * everywhere automatically.
 */

export type Maybe<T> = T | null;

export const site = {
  /** Working brand name. Replace if the clinic has another name. */
  brandName: "בליעה בטוחה",
  brandTagline: "הערכות בליעה למבוגרים, בבית",
  /** Production URL, used for canonical links, sitemap and structured data. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.co.il",
  locale: "he_IL",

  clinician: {
    fullName: null as Maybe<string>, // e.g. "ד״ר/גב׳ ..."
    title: "קלינאית תקשורת",
    /** Israeli Ministry of Health licence number (תעודת עיסוק) */
    licenseNumber: null as Maybe<string>,
    photo: null as Maybe<{ src: string; alt: string }>,
    education: [] as string[], // e.g. "B.A. בהפרעות בתקשורת, אוניברסיטת ..."
    trainings: [] as string[], // e.g. "הכשרה ב-FEES", "קורס IDDSI"
    experience: [] as string[], // e.g. "X שנות עבודה במחלקה גריאטרית ב..."
    memberships: [] as string[], // e.g. "חברה באגודה הישראלית לקלינאות תקשורת"
    languages: [] as string[], // e.g. "עברית", "אנגלית", "רוסית"
    /** Short personal paragraph in her own voice. Leave null until written/approved. */
    personalNote: null as Maybe<string>,
  },

  contact: {
    /** Display format, e.g. "050-123-4567" */
    phoneDisplay: null as Maybe<string>,
    /** International format without +, e.g. "972501234567" (used for tel: and WhatsApp) */
    phoneE164: null as Maybe<string>,
    whatsappE164: null as Maybe<string>,
    email: null as Maybe<string>,
    /** Free text, e.g. "א׳-ה׳ 08:00-18:00" */
    hours: null as Maybe<string>,
    /** Typical response time promise. Keep honest. */
    responseTime: null as Maybe<string>,
  },

  service: {
    /** Cities / regions where home visits are offered */
    areas: [] as string[],
    /** Wording about price. Keep null until decided. */
    priceNote: null as Maybe<string>,
    /** Typical visit length, e.g. "כשעה עד שעה וחצי" */
    durationNote: null as Maybe<string>,
    /** Whether a written summary is provided and when, e.g. "תוך 3 ימי עבודה" */
    reportNote: null as Maybe<string>,
    /** Referral / insurance policy wording */
    referralNote: null as Maybe<string>,
    /** Institutional work (nursing homes, assisted living) */
    institutionsNote: null as Maybe<string>,
  },

  social: {
    facebook: null as Maybe<string>,
    instagram: null as Maybe<string>,
    linkedin: null as Maybe<string>,
  },

  /** Last date the clinical content was reviewed (ISO). */
  contentReviewedAt: "2026-12-17",
  /** Set to true only after the clinician approved all clinical content. */
  clinicalContentApproved: false,
} as const;

export const emergency = {
  number: "101",
  service: "מד״א",
};

export function telHref(): string | null {
  return site.contact.phoneE164 ? `tel:+${site.contact.phoneE164}` : null;
}

export function whatsappHref(text?: string): string | null {
  const n = site.contact.whatsappE164 ?? site.contact.phoneE164;
  if (!n) return null;
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${n}${q}`;
}

export function clinicianDisplayName(): string {
  return site.clinician.fullName ?? "קלינאית התקשורת";
}

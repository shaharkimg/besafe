/**
 * Business and clinician details, in one place.
 *
 * Fill in each value once it is confirmed. Anything left as `null` (or an empty
 * list) is simply not shown on the site: no "to be completed" text ever reaches
 * the public pages. The review dashboard (/review/, preview builds only) lists
 * every field that is still empty.
 *
 * Do not enter a private home address here unless it should appear publicly.
 */
export const business = {
  /** Brand name as it appears on the site. */
  name: 'ביס-סייף',
  nameLatin: 'BIS-SAFE',
  tagline: 'קלינאות תקשורת ובליעה',

  /** Phone for click-to-call, Israeli format, digits only. Example: '0501234567'. */
  phone: null as string | null,
  /** WhatsApp number, Israeli format, digits only. Often the same as the phone. */
  whatsapp: null as string | null,
  /** Public email address, if one should be shown. */
  email: null as string | null,

  /**
   * Confirmed service areas, in Hebrew, for example ['כפר סבא', 'רעננה'].
   * Leave empty until confirmed: the service-area section stays hidden.
   */
  serviceAreas: [] as string[],

  /** Opening hours text, for example 'א׳–ה׳, 08:00–18:00'. */
  hours: null as string | null,

  /** Languages in which the clinician actually provides sessions. */
  serviceLanguages: ['עברית'] as string[],

  /** Questions answered on the FAQ page once the clinician confirms them. */
  practical: {
    visitDuration: null as string | null,
    referralNeeded: null as string | null,
    writtenSummary: null as string | null,
    nursingHomeVisits: null as string | null,
    price: null as string | null,
  },

  clinician: {
    /** Full name as it should appear publicly. */
    name: null as string | null,
    /** Professional title. */
    title: 'קלינאית תקשורת',
    /** Degrees and institutions, one line each. */
    education: [] as string[],
    /** Israeli Ministry of Health license number. */
    licenseNumber: null as string | null,
    /** Clinical experience, one line each. */
    experience: [] as string[],
    /** Post-graduate training (for example FEES courses), one line each. */
    training: [] as string[],
    /** Areas of expertise, one line each. */
    expertise: [] as string[],
    /** Path to a real photograph under /public, for example '/images/clinician.webp'. */
    photo: null as string | null,
    /** Professional profiles (for example LinkedIn) for structured data. */
    profiles: [] as string[],
  },
};

export type Business = typeof business;

export const telHref = (n: string) => `tel:+972${n.replace(/\D/g, '').replace(/^0/, '')}`;
export const waHref = (n: string, text?: string) =>
  `https://wa.me/972${n.replace(/\D/g, '').replace(/^0/, '')}` + (text ? `?text=${encodeURIComponent(text)}` : '');

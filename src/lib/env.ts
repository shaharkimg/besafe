/**
 * Build-time switches. Pages are prerendered, so these are read once per build.
 *
 * Production (Vercel production deployments, or CONTENT_MODE=production):
 *   only live content (approved, published, needs-update) is built, and pages are indexable.
 * Every other build (Vercel previews, local dev):
 *   draft content is built too, marked with a review banner, and every page is noindex.
 */
export const isProduction =
  process.env.CONTENT_MODE === 'production' ||
  (process.env.CONTENT_MODE !== 'preview' && process.env.VERCEL_ENV === 'production');

export const showDrafts = !isProduction;

/** The contact form is presented as active only when delivery is actually configured. */
export const contactFormEnabled = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);

export const gscVerification = process.env.PUBLIC_GSC_VERIFICATION || null;
export const analyticsEnabled = process.env.PUBLIC_ANALYTICS === 'vercel';

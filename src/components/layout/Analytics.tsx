import Script from "next/script";

/**
 * Privacy-first conversion measurement (optional).
 * Loads Plausible only when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set: no cookies,
 * no personal data. Only named conversion events are sent (see lib/track.ts).
 * Questionnaire answers are NEVER sent to analytics.
 */
export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;
  return (
    <Script
      defer
      data-domain={domain}
      src={process.env.NEXT_PUBLIC_PLAUSIBLE_SRC ?? "https://plausible.io/js/script.tagged-events.outbound-links.js"}
      strategy="afterInteractive"
    />
  );
}

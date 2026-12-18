import { business } from '../config/business';

/** JSON-LD builders. Only confirmed facts from src/config/business.ts are emitted. */

export const orgId = (site: URL) => new URL('/#organization', site).href;
export const personId = (site: URL) => new URL('/about/#clinician', site).href;

export function organizationLd(site: URL) {
  const c = business.clinician;
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId(site),
    name: business.name,
    alternateName: business.nameLatin,
    url: new URL('/', site).href,
    logo: new URL('/apple-touch-icon.png', site).href,
    description: 'הערכות בליעה למבוגרים בבית, במוסדות רפואיים ובהוסטלים, והדרכת משפחות וצוותים.',
    ...(business.phone && { telephone: '+972' + business.phone.replace(/^0/, '') }),
    ...(business.email && { email: business.email }),
    ...(business.serviceAreas.length && { areaServed: business.serviceAreas.map((name) => ({ '@type': 'Place', name })) }),
    ...(c.name && { founder: { '@id': personId(site) } }),
  };
}

export function personLd(site: URL) {
  const c = business.clinician;
  if (!c.name) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId(site),
    name: c.name,
    jobTitle: c.title,
    worksFor: { '@id': orgId(site) },
    url: new URL('/about/', site).href,
    ...(c.photo && { image: new URL(c.photo, site).href }),
    ...(c.profiles.length && { sameAs: c.profiles }),
    knowsAbout: ['דיספגיה', 'הערכת בליעה', 'קלינאות תקשורת'],
  };
}

export function websiteLd(site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': new URL('/#website', site).href,
    name: business.name,
    url: new URL('/', site).href,
    inLanguage: 'he',
    publisher: { '@id': orgId(site) },
  };
}

export function breadcrumbLd(site: URL, crumbs: { name: string; href?: string }[], current: string) {
  const items = [{ name: 'דף הבית', href: '/' }, ...crumbs];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.href ? new URL(c.href, site).href : current,
    })),
  };
}

export function articleLd(
  site: URL,
  a: { title: string; description: string; url: string; published: Date; updated: Date; reviewedBy: string | null; reviewedOn: Date | null },
) {
  const author = business.clinician.name ? { '@id': personId(site) } : { '@id': orgId(site) };
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    headline: a.title,
    description: a.description,
    url: a.url,
    inLanguage: 'he',
    datePublished: a.published.toISOString().slice(0, 10),
    dateModified: a.updated.toISOString().slice(0, 10),
    author,
    publisher: { '@id': orgId(site) },
    image: new URL('/og/default.png', site).href,
    ...(a.reviewedBy && { reviewedBy: { '@type': 'Person', name: a.reviewedBy } }),
    ...(a.reviewedOn && { lastReviewed: a.reviewedOn.toISOString().slice(0, 10) }),
  };
}

export function serviceLd(site: URL, s: { name: string; description: string; url: string; audience?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.description,
    url: s.url,
    serviceType: 'הערכת בליעה',
    provider: { '@id': orgId(site) },
    ...(s.audience && { audience: { '@type': 'Audience', audienceType: s.audience } }),
    ...(business.serviceAreas.length && { areaServed: business.serviceAreas.map((name) => ({ '@type': 'Place', name })) }),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

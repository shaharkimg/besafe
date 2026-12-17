import type { Metadata } from "next";
import { site } from "@/content/site";

export function pageMeta({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type,
      locale: site.locale,
      siteName: site.brandName,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: site.brandName }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

/** Structured data for the practice. Fields that are still unknown are omitted, never invented. */
export function businessJsonLd() {
  const c = site.contact;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${site.url}/#practice`,
    name: site.brandName,
    description: "הערכות בליעה קליניות למבוגרים בבית המטופל, על ידי קלינאית תקשורת.",
    url: site.url,
    medicalSpecialty: "SpeechPathology",
    availableService: {
      "@type": "MedicalProcedure",
      name: "הערכת בליעה קלינית",
      alternateName: "Clinical Swallowing Evaluation",
      procedureType: "NoninvasiveProcedure",
    },
    inLanguage: "he",
  };
  if (c.phoneE164) data.telephone = `+${c.phoneE164}`;
  if (c.email) data.email = c.email;
  if (site.service.areas.length) {
    data.areaServed = site.service.areas.map((a) => ({ "@type": "City", name: a }));
  }
  if (site.clinician.fullName) {
    data.employee = { "@type": "Person", name: site.clinician.fullName, jobTitle: site.clinician.title };
  }
  return data;
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

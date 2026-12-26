import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getAllArticles } from "@/lib/articles";

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/swallowing-assessment", priority: 0.9 },
  { path: "/home-assessment", priority: 0.9 },
  { path: "/check", priority: 0.8 },
  { path: "/contact", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/faq", priority: 0.7 },
  { path: "/articles", priority: 0.7 },
  { path: "/institutions", priority: 0.6 },
  { path: "/urgent", priority: 0.5 },
  { path: "/sources", priority: 0.4 },
  { path: "/disclaimer", priority: 0.2 },
  { path: "/privacy", priority: 0.2 },
  { path: "/accessibility", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const reviewed = new Date(site.contentReviewedAt);
  return [
    ...pages.map((p) => ({ url: `${site.url}${p.path}`, lastModified: reviewed, priority: p.priority })),
    ...getAllArticles().map((a) => ({
      url: `${site.url}/articles/${a.slug}`,
      lastModified: new Date(a.updated),
      priority: 0.6,
    })),
  ];
}

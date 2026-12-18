import type { APIRoute } from 'astro';
import { indexablePages } from '../lib/pages';
import { isProduction } from '../lib/env';

/** Only live, indexable pages. Preview builds publish an empty sitemap. */
export const GET: APIRoute = async ({ site }) => {
  const pages = isProduction ? await indexablePages() : [];
  const urls = pages
    .map((p) => `  <url><loc>${new URL(p.path, site).href}</loc>${p.updated ? `<lastmod>${p.updated.toISOString().slice(0, 10)}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

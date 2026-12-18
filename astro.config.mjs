// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// The public address of the site. Change it in one place (the PUBLIC_SITE_URL
// environment variable in Vercel) when a branded domain is connected: canonical
// URLs, the sitemap, Open Graph tags and structured data all follow it.
const site = process.env.PUBLIC_SITE_URL || 'https://besafe-livid.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'always',
  output: 'static',
  adapter: vercel({ webAnalytics: { enabled: process.env.PUBLIC_ANALYTICS === 'vercel' } }),
  build: { format: 'directory', inlineStylesheets: 'auto' },
  image: { responsiveStyles: false },
  i18n: {
    defaultLocale: 'he',
    locales: ['he', 'en', 'ru', 'ar', 'tl'],
    routing: { prefixDefaultLocale: false },
  },
  devToolbar: { enabled: false },
});

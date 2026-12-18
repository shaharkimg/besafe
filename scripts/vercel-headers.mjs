// Adds site-wide response headers to the Vercel Build Output written by the
// Astro adapter (.vercel/output/config.json). Runs after `astro build` on Vercel.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const file = '.vercel/output/config.json';
if (!existsSync(file)) {
  console.log('vercel-headers: no build output, skipped');
  process.exit(0);
}
const config = JSON.parse(readFileSync(file, 'utf8'));
const security = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()',
};
const routes = [
  { src: '^/(.*)$', headers: security, continue: true },
  { src: '^/fonts/(.*)$', headers: { 'Cache-Control': 'public, max-age=31536000, immutable' }, continue: true },
  { src: '^/api/(.*)$', headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' }, continue: true },
];
// Preview deployments must never be indexed, even if a page slipped through.
if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') {
  routes.push({ src: '^/(.*)$', headers: { 'X-Robots-Tag': 'noindex, nofollow' }, continue: true });
}
config.routes = [...routes, ...config.routes.filter((r) => !routes.some((x) => x.src === r.src && JSON.stringify(x.headers) === JSON.stringify(r.headers)))];
writeFileSync(file, JSON.stringify(config, null, '\t'));
console.log(`vercel-headers: added ${routes.length} header routes`);

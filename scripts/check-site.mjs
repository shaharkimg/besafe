// Static checks on the built site (dist/client). Run after a build:
//   node scripts/check-site.mjs            (mode read from the build's robots.txt)
// Exits non-zero on any failure.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = 'dist/client';
const robots = readFileSync(join(root, 'robots.txt'), 'utf8');
const production = robots.includes('Allow: /');
const site = (robots.match(/Sitemap: (https?:\/\/[^/]+)/) ?? [, 'https://besafe-livid.vercel.app'])[1];
const errors = [];
const fail = (file, msg) => errors.push(`${file}: ${msg}`);

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const html = walk(root).filter((f) => f.endsWith('.html'));
const pathOf = (f) => '/' + relative(root, f).replace(/index\.html$/, '').replace(/\\/g, '/');
const exists = (href) => {
  const clean = decodeURI(href.split(/[?#]/)[0]);
  if (clean.startsWith('/api/')) return true;
  const p = join(root, clean);
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
};
const titles = new Map(), descriptions = new Map();
const placeholders = ['ממתין להשלמה', 'להשלמה', 'TODO', 'lorem', 'undefined', '[object Object]'];

for (const file of html) {
  const s = readFileSync(file, 'utf8');
  const path = pathOf(file);
  const is404 = file.endsWith('404.html');
  const h1 = s.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) fail(path, `expected one <h1>, found ${h1}`);
  const title = s.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  if (!title) fail(path, 'missing <title>');
  else titles.set(title, [...(titles.get(title) ?? []), path]);
  const desc = s.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!desc || (desc.length < 50 && !is404 && path !== '/review/')) fail(path, 'missing or short meta description');
  else if (desc.length > 170) fail(path, `meta description too long (${desc.length})`);
  else descriptions.set(desc, [...(descriptions.get(desc) ?? []), path]);
  const canonical = s.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (!canonical) fail(path, 'missing canonical');
  else if (!is404 && canonical !== site + path) fail(path, `canonical ${canonical} does not match ${site + path}`);
  if (!s.includes('<html lang="he" dir="rtl">')) fail(path, 'missing lang/dir on <html>');
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { fail(path, 'invalid JSON-LD'); }
  }
  for (const m of s.matchAll(/<img\b[^>]*>/g)) if (!/\salt(=|\s|>)/.test(m[0])) fail(path, 'image without alt');
  for (const m of s.matchAll(/href="(\/[^"]*)"/g)) if (!exists(m[1])) fail(path, `broken internal link ${m[1]}`);
  const text = s.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  for (const p of placeholders) if (text.includes(p)) fail(path, `placeholder text "${p}"`);
  const robotsMeta = s.match(/<meta name="robots" content="([^"]*)"/)?.[1];
  if (production) {
    if (s.includes('pending-banner') || s.includes('draft-tag') || s.includes('pending-block')) fail(path, 'unapproved content in a production build');
    if (s.includes('href="/review/"')) fail(path, 'link to the review dashboard in production');
    if (!is404 && robotsMeta !== 'index,follow,max-image-preview:large') fail(path, `not indexable: ${robotsMeta}`);
  } else if (robotsMeta !== 'noindex,nofollow') fail(path, 'preview page is indexable');
}
for (const [t, ps] of titles) if (ps.length > 1) fail(ps.join(', '), `duplicate title "${t}"`);
for (const [d, ps] of descriptions) if (ps.length > 1) fail(ps.join(', '), `duplicate description`);

if (production) {
  if (existsSync(join(root, 'review'))) fail('/review/', 'review dashboard built in production');
  const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(site, ''));
  for (const l of locs) if (!exists(l)) fail('sitemap.xml', `lists missing page ${l}`);
  const pages = html.filter((f) => !f.endsWith('404.html')).map(pathOf);
  for (const p of pages) if (!locs.includes(p)) fail('sitemap.xml', `missing ${p}`);
}

console.log(`${production ? 'production' : 'preview'} build: ${html.length} HTML files checked`);
if (errors.length) {
  console.error(errors.map((e) => '  ✗ ' + e).join('\n'));
  console.error(`${errors.length} problem(s)`);
  process.exit(1);
}
console.log('all checks passed');

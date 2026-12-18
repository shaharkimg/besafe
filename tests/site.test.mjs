// Browser tests against the built site in dist/client.
// Run after a build: node --test tests/   (npm test builds production first)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const root = 'dist/client';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const production = readFileSync(join(root, 'robots.txt'), 'utf8').includes('Allow: /');
let server, base, browser;

before(async () => {
  server = createServer((req, res) => {
    let p = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
    if (!existsSync(p)) { res.writeHead(404, { 'Content-Type': types['.html'] }); return res.end(readFileSync(join(root, '404.html'))); }
    res.writeHead(200, { 'Content-Type': types[extname(p)] ?? 'application/octet-stream' });
    res.end(readFileSync(p));
  }).listen(0);
  base = `http://localhost:${server.address().port}`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

/** Opens a page, recording console errors and every request that leaves the site. */
async function open(path, options = {}) {
  const context = await browser.newContext({ locale: 'he-IL', reducedMotion: 'reduce', ...options });
  const page = await context.newPage();
  const errors = [], external = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('404') && errors.push(m.text()));
  page.on('request', (r) => !r.url().startsWith(base) && !r.url().startsWith('data:') && external.push(r.url()));
  await page.goto(base + path, { waitUntil: 'networkidle' });
  return { page, context, errors, external };
}

const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
/** Every page in the build. */
const allPages = walk(root).filter((f) => f.endsWith('index.html')).map((f) => '/' + f.slice(root.length + 1).replace(/index\.html$/, ''));
const keyPages = ['/', '/symptoms/', '/knowledge/', '/symptoms/coughing-while-eating-drinking/', '/services/institutional-assessment/', '/tools/swallowing-questionnaire/', '/resources/staff-preparation-checklist/', '/contact/', '/faq/', '/about/'];

test('key pages load without script errors or third-party requests', async () => {
  for (const path of keyPages) {
    const { errors, external, context } = await open(path);
    assert.deepEqual(errors, [], `${path} script errors`);
    assert.deepEqual(external, [], `${path} contacted another site`);
    await context.close();
  }
});

test('home page: new headline and both calls to action', async () => {
  const { page, context } = await open('/');
  assert.match(await page.locator('h1').innerText(), /כשהאכילה כבר לא\s*מרגישה כמו פעם/);
  assert.equal(await page.locator('.hero a.btn', { hasText: 'לתיאום הערכת בליעה' }).count(), 1);
  assert.equal(await page.locator('.hero a', { hasText: 'איך אדע אם כדאי לפנות להערכה?' }).count(), 1);
  assert.equal(await page.locator('#paths li').count(), 4);
  await context.close();
});

test('old in-page addresses redirect to the new pages', async () => {
  const { page, context } = await open('/#/learn/cough/');
  await page.waitForURL('**/symptoms/coughing-while-eating-drinking/');
  await page.goto(base + '/#/info/');
  await page.waitForURL('**/sources/');
  await context.close();
});

test('questionnaire: works without storing or sending answers', async () => {
  const { page, context, external } = await open('/tools/swallowing-questionnaire/');
  const posts = [];
  page.on('request', (r) => r.method() !== 'GET' && posts.push(r.url()));
  await page.getByRole('button', { name: 'אני עונה עבור בן משפחה' }).click();
  for (let i = 0; i < 6; i++) await page.locator('#survey .actions button', { hasText: 'לא' }).first().click();
  assert.ok((await page.locator('#survey').innerText()).length > 50);
  assert.deepEqual(posts, []);
  assert.deepEqual(external, []);
  const stored = await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage), cookie: document.cookie }));
  assert.deepEqual(stored, { local: [], session: [], cookie: '' });
  await context.close();
});

test('contact form is not presented as working when delivery is not configured', async () => {
  const { page, context } = await open('/contact/?topic=hostel');
  const form = page.locator('form.contact-form');
  if ((await form.getAttribute('data-enabled')) === 'false') {
    assert.equal(await form.locator('button[type=submit], button:not([type])').first().isDisabled(), true);
  }
  assert.equal(await form.locator('[name=kind][value=organization]').isChecked(), true);
  assert.equal(await form.locator('select[name=topic]').inputValue(), 'hostel');
  await context.close();
});

test('no horizontal scrolling on a phone (every page)', async () => {
  for (const path of allPages) {
    const { page, context } = await open(path, { viewport: { width: 360, height: 740 } });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(overflow <= 1, `${path} overflows by ${overflow}px`);
    await context.close();
  }
});

test('accessibility: no serious or critical axe violations, WCAG 2.x A/AA (every page)', async () => {
  const report = [];
  for (const path of allPages) {
    const { page, context } = await open(path);
    await page.addScriptTag({ content: axeSource });
    const result = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }));
    for (const v of result.violations.filter((v) => ['serious', 'critical'].includes(v.impact))) {
      report.push(`${path}: ${v.id} (${v.impact}) ×${v.nodes.length} ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`);
    }
    await context.close();
  }
  assert.deepEqual(report, []);
});

test('mealtime journal keeps entries on the device only', { skip: production && 'journal is pending review: not in production builds' }, async () => {
  const { page, context, external } = await open('/tools/mealtime-journal/');
  const posts = [];
  page.on('request', (r) => r.method() !== 'GET' && posts.push(r.url()));
  await page.locator('input[name=signs][value=cough]').check();
  await page.getByRole('button', { name: 'הוספה ליומן' }).click();
  assert.equal(await page.locator('.journal-entries tbody tr').count(), 1);
  assert.deepEqual(posts, []);
  assert.deepEqual(external, []);
  page.once('dialog', (d) => d.accept());
  await page.getByRole('button', { name: 'מחיקת כל היומן' }).click();
  assert.equal(await page.evaluate(() => localStorage.getItem('bis-journal')), null);
  await context.close();
});

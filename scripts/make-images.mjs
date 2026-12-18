// Renders the social-sharing image (public/og/default.png, 1200×630) and the
// home-screen icon (public/apple-touch-icon.png, 180×180) from the site's own
// logo and font. Run: node scripts/make-images.mjs
import { createRequire } from 'node:module';
// Playwright is used from the machine's global install (not a project dependency).
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync, mkdirSync } from 'node:fs';

const logo = readFileSync('public/logo.svg', 'utf8');
const font = readFileSync('public/fonts/heebo-hebrew.woff2').toString('base64');
const latin = readFileSync('public/fonts/heebo-latin.woff2').toString('base64');
const css = `
@font-face{font-family:Heebo;src:url(data:font/woff2;base64,${font}) format('woff2');unicode-range:U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F}
@font-face{font-family:Heebo;src:url(data:font/woff2;base64,${latin}) format('woff2')}
*{margin:0;box-sizing:border-box}body{font-family:Heebo,sans-serif}`;

const og = `<!doctype html><html lang="he" dir="rtl"><style>${css}
body{width:1200px;height:630px;background:#071422;color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:72px 84px}
.top{display:flex;align-items:center;gap:26px}.top svg{width:84px;height:100px}
.brand{font-size:46px;font-weight:700}.brand small{display:block;font-size:26px;font-weight:400;color:#9fc4e0}
h1{font-size:76px;line-height:1.12;font-weight:700;max-width:960px}
.bar{display:flex;justify-content:space-between;align-items:flex-end;border-top:2px solid #ea7e0e;padding-top:22px;font-size:30px;color:#cfe1ef}
</style><body><div class="top">${logo}<div class="brand">ביס-סייף<small>קלינאות תקשורת ובליעה</small></div></div>
<h1>כשהאכילה כבר לא מרגישה כמו פעם.</h1>
<div class="bar"><span>הערכות בליעה למבוגרים, בבית ובמסגרות טיפוליות</span></div></body></html>`;

const icon = `<!doctype html><html><style>${css}
body{width:180px;height:180px;background:#071422;display:grid;place-items:center}svg{width:104px;height:124px}</style><body>${logo}</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
mkdirSync('public/og', { recursive: true });
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(og);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og/default.png' });
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(icon);
await page.screenshot({ path: 'public/apple-touch-icon.png' });
await browser.close();
console.log('wrote public/og/default.png and public/apple-touch-icon.png');

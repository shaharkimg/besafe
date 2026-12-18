import type { APIRoute } from 'astro';

/**
 * Contact form delivery. Runs on demand (a Vercel function), not prerendered.
 * Sends the minimal fields by email through Resend when RESEND_API_KEY and
 * CONTACT_TO_EMAIL are set; otherwise answers 503 and the form stays disabled.
 * Nothing from the request is logged: it may contain personal details.
 */
export const prerender = false;

const TOPICS: Record<string, string> = {
  home: 'תיאום הערכת בליעה בבית',
  family: 'בירור עבור בן משפחה',
  self: 'אני חווה קושי באכילה או בבליעה',
  consult: 'שיחת התייעצות',
  medical: 'תיאום הערכה במוסד רפואי',
  hostel: 'תיאום הערכה בהוסטל או בדיור נתמך',
  staff: 'התייעצות מטעם צוות המסגרת',
  training: 'הדרכה לצוות המסגרת',
};
const ORG_TOPICS = ['medical', 'hostel', 'staff', 'training'];
const METHODS: Record<string, string> = { call: 'שיחת טלפון', whatsapp: 'וואטסאפ' };
const KINDS: Record<string, string> = { private: 'פנייה פרטית', organization: 'פנייה מטעם מסגרת' };

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const POST: APIRoute = async ({ request }) => {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return json({ ok: false, error: 'not-configured' }, 503);

  if (!request.headers.get('content-type')?.includes('application/json')) return json({ ok: false, error: 'bad-request' }, 415);
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'bad-request' }, 400);
  }
  const str = (k: string) => (typeof body[k] === 'string' ? (body[k] as string).trim() : '');

  // Honeypot: real visitors never fill this hidden field. Pretend success.
  if (str('website')) return json({ ok: true });

  const kind = str('kind');
  const topic = str('topic');
  const name = str('name');
  const phone = str('phone').replace(/[\s-]/g, '');
  const method = str('method') || 'call';
  const errors = [
    !KINDS[kind] && 'kind',
    (!TOPICS[topic] || ORG_TOPICS.includes(topic) !== (kind === 'organization')) && 'topic',
    (name.length < 2 || name.length > 80) && 'name',
    !/^0\d{8,9}$/.test(phone) && 'phone',
    !METHODS[method] && 'method',
  ].filter(Boolean);
  if (errors.length) return json({ ok: false, error: 'invalid', fields: errors }, 422);

  const rows = [
    ['סוג הפנייה', KINDS[kind]],
    ['נושא', TOPICS[topic]],
    ['שם', name],
    ['טלפון', phone],
    ['דרך קשר מועדפת', METHODS[method]],
  ];
  const html = `<div dir="rtl" style="font-family:Arial,sans-serif;font-size:16px"><h2>פנייה חדשה מהאתר</h2><table>${rows
    .map(([k, v]) => `<tr><th align="right" style="padding:4px 12px 4px 0">${k}</th><td>${escape(v)}</td></tr>`)
    .join('')}</table></div>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || 'BIS-SAFE <onboarding@resend.dev>',
      to: [to],
      subject: `פנייה חדשה מהאתר: ${TOPICS[topic]}`,
      html,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
    }),
  }).catch(() => null);

  if (!res?.ok) {
    // Log only the status code, never the submitted details.
    console.error('contact: delivery failed', res?.status ?? 'network');
    return json({ ok: false, error: 'delivery' }, 502);
  }
  return json({ ok: true });
};

export const ALL: APIRoute = () => json({ ok: false, error: 'method' }, 405);

import { contactSchema, reasons } from "@/lib/contact-schema";

/**
 * Contact endpoint.
 * - Validates with zod (same schema as the client).
 * - Spam protection: honeypot field, minimum fill time, per-IP rate limit.
 * - Delivery: Resend (RESEND_API_KEY + CONTACT_TO_EMAIL) or a generic webhook
 *   (CONTACT_WEBHOOK_URL). Nothing is stored on the server.
 * - Personal details are never written to logs.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number) {
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(req: Request) {
  const now = Date.now();
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { ok: false, error: "validation", fields: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }
  const d = parsed.data;

  // Honeypot or too-fast submission: pretend success, do nothing.
  if (d.website || now - d.startedAt < 3000) {
    return Response.json({ ok: true });
  }
  if (rateLimited(ip, now)) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const reasonLabel = reasons.find((r) => r.value === d.reason)?.label ?? d.reason;
  const lines = [
    `סוג פנייה: ${reasonLabel}`,
    `שם: ${d.name}`,
    `טלפון: ${d.phone}`,
    `דרך מועדפת לחזרה: ${d.preferred === "whatsapp" ? "WhatsApp" : "שיחת טלפון"}`,
    d.area ? `אזור: ${d.area}` : null,
    d.organization ? `מוסד/מסגרת: ${d.organization}` : null,
    d.message ? `הודעה: ${d.message}` : null,
  ].filter(Boolean) as string[];

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "website@resend.dev";
  const webhook = process.env.CONTACT_WEBHOOK_URL;

  try {
    if (resendKey && to) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [to],
          subject: `פנייה חדשה מהאתר: ${reasonLabel}`,
          text: lines.join("\n"),
          html: `<div dir="rtl" style="font-family:Arial,sans-serif;font-size:16px;line-height:1.6">${lines
            .map((l) => `<p style="margin:0 0 6px">${escapeHtml(l)}</p>`)
            .join("")}</div>`,
        }),
      });
      if (!res.ok) throw new Error(`resend ${res.status}`);
    } else if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: d.reason, reasonLabel, name: d.name, phone: d.phone, preferred: d.preferred, area: d.area, organization: d.organization, message: d.message }),
      });
      if (!res.ok) throw new Error(`webhook ${res.status}`);
    } else if (process.env.NODE_ENV === "production") {
      return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
    } else {
      console.info("[contact] delivery not configured (dev). Submission accepted, not sent.");
    }
  } catch (e) {
    console.error("[contact] delivery failed:", e instanceof Error ? e.message : "unknown");
    return Response.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}

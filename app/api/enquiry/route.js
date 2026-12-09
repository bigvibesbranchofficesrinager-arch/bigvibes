import { createTransport } from "nodemailer";
import { packageOptions } from "@/data/packages";
import { validateEnquiry } from "@/lib/validation";
import { site } from "@/lib/site";

// Delivery channels (configure at least one in production):
//   GMAIL_USER + GMAIL_APP_PASSWORD [+ ENQUIRY_TO_EMAIL]       -> email via Gmail SMTP
//   RESEND_API_KEY + ENQUIRY_TO_EMAIL [+ ENQUIRY_FROM_EMAIL]   -> email via Resend
//   ENQUIRY_WEBHOOK_URL [+ ENQUIRY_WEBHOOK_SECRET]              -> POST JSON (Sheets, CRM, Zapier…)
// The API answers { ok: true } only when at least one channel confirms delivery.

const allowedPackages = packageOptions.map((o) => o.value);
const packageLabel = Object.fromEntries(packageOptions.map((o) => [o.value, o.label]));

const MIN_FILL_MS = 2500;
const MAX_BODY_BYTES = 10_000;
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };
const hits = new Map(); // best-effort, per server instance

function json(body, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function clientIp(request) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function rateLimited(ip, now) {
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

function originHost(origin) {
  try {
    return new URL(origin).host;
  } catch {
    return null;
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function formatEnquiry(enquiry) {
  const rows = [
    ["Name", enquiry.name],
    ["Mobile", `+91 ${enquiry.phone}`],
    ["Travel date", enquiry.travelDate || "Not given"],
    ["Travellers", enquiry.travellers || "Not given"],
    ["Package", enquiry.packageLabel || "Not given"],
    ["Message", enquiry.message || "-"],
    ["Page", enquiry.pageUrl || "-"],
    ["Enquiry ID", enquiry.id],
  ];
  const html = `<h2>New Kashmir enquiry</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${escapeHtml(k)}</b></td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;
  const subject = `New enquiry: ${enquiry.name}${enquiry.travellers ? `, ${enquiry.travellers} pax` : ""}${enquiry.travelDate ? `, ${enquiry.travelDate}` : ""}`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  return { subject, html, text };
}

// Gmail SMTP with an app password (Google Account > Security > App passwords).
let gmailTransport;
async function sendGmail(enquiry) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !pass) return null;
  gmailTransport ??= createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  });
  const { subject, html, text } = formatEnquiry(enquiry);
  await gmailTransport.sendMail({
    from: { name: `${site.shortName} Website`, address: user },
    to: process.env.ENQUIRY_TO_EMAIL || user,
    subject,
    html,
    text,
  });
  return true;
}

async function sendEmail(enquiry) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!key || !to) return null;
  const { subject, html, text } = formatEnquiry(enquiry);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL || `${site.shortName} Website <onboarding@resend.dev>`,
      to: to.split(",").map((s) => s.trim()),
      subject,
      html,
      text,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  return true;
}

async function sendWebhook(enquiry) {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return null;
  const headers = { "Content-Type": "application/json" };
  if (process.env.ENQUIRY_WEBHOOK_SECRET) headers["X-Webhook-Secret"] = process.env.ENQUIRY_WEBHOOK_SECRET;
  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(enquiry),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  return true;
}

export async function POST(request) {
  const now = Date.now();

  // Same-origin check: browsers always send Origin on cross-site POSTs.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (origin && host && originHost(origin) !== host) {
    return json({ ok: false, message: "This request was blocked." }, 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, message: "Unsupported request format." }, 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, message: "Your enquiry is too long. Shorten the message and try again." }, 413);
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, message: "Your enquiry could not be read. Refresh the page and try again." }, 400);
  }

  if (rateLimited(clientIp(request), now)) {
    return json({ ok: false, message: "Too many enquiries were sent from this connection. Wait a few minutes, or contact us on WhatsApp." }, 429);
  }

  // Spam checks: honeypot filled, or form submitted faster than a person could.
  const elapsed = Number(body.elapsedMs);
  if (body.company_website || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return json({ ok: false, message: "Your enquiry could not be verified. Wait a moment and send it again." }, 400);
  }

  const { valid, errors, data } = validateEnquiry(body, allowedPackages, { requireDate: false });
  if (!valid) {
    return json({ ok: false, errors, message: "Some details need attention. Check the highlighted fields." }, 422);
  }

  const enquiry = {
    id: crypto.randomUUID(),
    receivedAt: new Date(now).toISOString(),
    ...data,
    packageLabel: packageLabel[data.packagePreference] || data.packagePreference,
    pageUrl: typeof body.pageUrl === "string" ? body.pageUrl.slice(0, 500) : "",
  };

  const results = await Promise.allSettled([sendGmail(enquiry), sendEmail(enquiry), sendWebhook(enquiry)]);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value === true);
  const configured = results.some((r) => !(r.status === "fulfilled" && r.value === null));
  results
    .filter((r) => r.status === "rejected")
    .forEach((r) => console.error("[enquiry] delivery failed:", r.reason?.message || r.reason));

  if (delivered) return json({ ok: true, enquiryId: enquiry.id });

  if (!configured && process.env.NODE_ENV !== "production") {
    console.info("[enquiry] No delivery channel configured (development). Enquiry:", enquiry);
    return json({ ok: true, enquiryId: enquiry.id, dev: true });
  }

  return json(
    { ok: false, message: "Your enquiry could not be sent right now. Call or WhatsApp us and we will help straight away." },
    configured ? 502 : 503
  );
}

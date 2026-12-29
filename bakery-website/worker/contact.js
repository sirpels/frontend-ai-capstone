// POST /api/contact: validates a contact form message and emails it to the
// project owner through Resend (https://resend.com).
//
// Configuration (Cloudflare Worker secrets, never in the repository):
// - RESEND_API_KEY      Resend API key with permission to send.
// - CONTACT_TO_EMAIL    Where messages are delivered. Without a verified
//                       sending domain, Resend only delivers to the address
//                       the Resend account was registered with.
// - CONTACT_FROM_EMAIL  Optional sender, for example
//                       "Crumb & Bloom <contact@your-verified-domain>".
//                       Defaults to Resend's shared test sender.
// Optional binding (wrangler.jsonc): CONTACT_RATE_LIMITER.
//
// The browser sends JSON and gets JSON back. Without JavaScript the form
// posts normally and gets a small HTML page back instead.
//
// Success is only reported once Resend has accepted the email and returned
// its id. Delivery problems are logged here and shown to the visitor as a
// short, useful message, never with provider details or secrets.

import { site } from "../app/content/site.js";
import { CONTACT_FIELDS, CONTACT_HONEYPOT, CONTACT_MIN_FILL_MS, validateContact } from "../app/lib/contact.js";

const { contact } = site;
const RESEND_URL = "https://api.resend.com/emails";
const DEFAULT_FROM = "Crumb & Bloom contact form <onboarding@resend.dev>";
const MAX_BODY_BYTES = 32 * 1024;
const PROVIDER_TIMEOUT = 10000;
const SUBMISSION_ID = /^[A-Za-z0-9-]{8,64}$/;

const MESSAGES = {
  method: "Please send the form using the button on the Contact page.",
  origin: "This form can only be sent from the Crumb & Bloom website.",
  tooLarge: "Your message is too long to send. Please shorten it and try again.",
  unreadable: "Your message could not be read. Please try again.",
  invalid: "Please check the highlighted fields and try again.",
  rateLimited: "You have sent several messages in a short time. Please wait a minute and try again.",
  notConfigured:
    "The contact form is not connected to an email service yet, so your message was not sent. Please call, message on WhatsApp or email instead.",
  providerBusy: "The email service is busy right now, so your message was not sent. Please try again in a minute.",
  failed:
    "Your message could not be delivered right now. Please try again later, or call, message on WhatsApp or email instead.",
  timeout: "The email service took too long to respond, so your message may not have been sent. Please try again.",
  sent: "Thank you. Your message has been sent.",
};

export async function handleContact(request, env) {
  const wantsHtml = !(request.headers.get("content-type") || "").includes("application/json");
  const reply = (status, body, headers = {}) =>
    wantsHtml ? htmlResponse(status, body, headers) : jsonResponse(status, body, headers);

  if (request.method !== "POST") {
    return reply(405, { ok: false, error: "method_not_allowed", message: MESSAGES.method }, { Allow: "POST" });
  }

  // Only accept messages sent from this site's own pages.
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return reply(403, { ok: false, error: "forbidden_origin", message: MESSAGES.origin });
  }

  if (Number(request.headers.get("content-length") || 0) > MAX_BODY_BYTES) {
    return reply(413, { ok: false, error: "too_large", message: MESSAGES.tooLarge });
  }

  let data;
  try {
    data = await readBody(request, wantsHtml);
  } catch (error) {
    const tooLarge = error.message === "too_large";
    return reply(tooLarge ? 413 : 400, {
      ok: false,
      error: tooLarge ? "too_large" : "bad_request",
      message: tooLarge ? MESSAGES.tooLarge : MESSAGES.unreadable,
    });
  }

  // Spam traps (see app/lib/contact.js): the hidden honeypot field was
  // filled in, or the form was sent within moments of appearing. These get
  // a normal-looking reply, so a script learns nothing, but no email is sent.
  // (Without JavaScript there is no timing, so only the honeypot applies.)
  const trap = data[CONTACT_HONEYPOT];
  const elapsed = Number(data.elapsed);
  if ((typeof trap === "string" && trap.trim()) || (data.elapsed != null && !(elapsed >= CONTACT_MIN_FILL_MS))) {
    return reply(200, { ok: true, message: MESSAGES.sent });
  }

  const { values, errors } = validateContact(data);
  if (Object.keys(errors).length > 0) {
    return reply(400, { ok: false, error: "invalid", message: MESSAGES.invalid, errors });
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL) {
    console.error("contact: RESEND_API_KEY or CONTACT_TO_EMAIL is not configured");
    return reply(503, { ok: false, error: "not_configured", message: MESSAGES.notConfigured });
  }

  // A few messages per visitor per minute. Approximate: Cloudflare counts
  // separately in each location, which is plenty to stop floods.
  if (env.CONTACT_RATE_LIMITER) {
    const key = request.headers.get("cf-connecting-ip") || "unknown";
    const { success } = await env.CONTACT_RATE_LIMITER.limit({ key: `contact:${key}` });
    if (!success) {
      return reply(429, { ok: false, error: "rate_limited", message: MESSAGES.rateLimited }, { "Retry-After": "60" });
    }
  }

  const headers = {
    Authorization: `Bearer ${env.RESEND_API_KEY}`,
    "Content-Type": "application/json",
  };
  // The browser sends the same id again if the visitor retries an unchanged
  // message, so Resend never delivers the same message twice.
  if (typeof data.submissionId === "string" && SUBMISSION_ID.test(data.submissionId)) {
    headers["Idempotency-Key"] = `contact-${data.submissionId}`;
  }

  let response;
  try {
    response = await fetch(RESEND_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(buildEmail(values, env, request)),
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT),
    });
  } catch (error) {
    const timedOut = error?.name === "TimeoutError";
    console.error("contact: request to Resend failed", error?.name, error?.message);
    return reply(timedOut ? 504 : 502, {
      ok: false,
      error: timedOut ? "provider_timeout" : "provider_unreachable",
      message: timedOut ? MESSAGES.timeout : MESSAGES.failed,
    });
  }

  const result = await response.json().catch(() => ({}));
  if (response.ok && typeof result.id === "string") {
    return reply(200, { ok: true, message: MESSAGES.sent });
  }

  // Logged for the owner (Workers logs); the visitor gets a plain message.
  console.error("contact: Resend rejected the email", response.status, result?.name, result?.message);
  if (response.status === 429) {
    return reply(503, { ok: false, error: "provider_busy", message: MESSAGES.providerBusy }, { "Retry-After": "60" });
  }
  return reply(502, { ok: false, error: "delivery_failed", message: MESSAGES.failed });
}

async function readBody(request, isForm) {
  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) throw new Error("too_large");
  if (!isForm) {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("bad_request");
    return parsed;
  }
  const params = new URLSearchParams(raw);
  const data = {};
  for (const key of [...CONTACT_FIELDS, CONTACT_HONEYPOT]) data[key] = params.get(key) ?? "";
  return data;
}

function buildEmail(values, env, request) {
  const { name, email, phone, subject, message } = values;
  const site = new URL(request.url).origin;
  const rows = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "Not provided"],
    ["Subject", subject || "Not provided"],
  ];
  const text = [
    "New message from the Crumb & Bloom contact form",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    message,
    "",
    `Sent from ${site}/contact. Reply to this email to answer ${name}.`,
  ].join("\n");
  const html = `<div style="font-family:Arial,sans-serif;color:#3b251c;line-height:1.5">
<h1 style="font-size:18px;margin:0 0 16px">New message from the Crumb &amp; Bloom contact form</h1>
<table style="border-collapse:collapse;margin-bottom:16px">${rows
    .map(
      ([label, value]) =>
        `<tr><th style="text-align:left;padding:4px 16px 4px 0;vertical-align:top">${label}</th><td style="padding:4px 0">${escapeHtml(value)}</td></tr>`,
    )
    .join("")}</table>
<p style="margin:0 0 4px;font-weight:bold">Message</p>
<p style="margin:0 0 16px;white-space:pre-wrap">${escapeHtml(message)}</p>
<p style="margin:0;color:#6b5248;font-size:13px">Sent from ${escapeHtml(site)}/contact. Reply to this email to answer ${escapeHtml(name)}.</p>
</div>`;

  return {
    from: env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
    to: [env.CONTACT_TO_EMAIL],
    reply_to: email,
    subject: `Crumb & Bloom contact: ${subject || "New message"} (from ${name})`.slice(0, 200),
    text,
    html,
  };
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function jsonResponse(status, body, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}

// Reply for visitors without JavaScript: a small page in the site's colours
// with the result and a way back to the form.
function htmlResponse(status, body, headers) {
  const errors = body.errors ? Object.values(body.errors) : [];
  const title = body.ok ? "Message sent" : "Message not sent";
  const page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="only light"><meta name="robots" content="noindex">
<title>${title} | Crumb &amp; Bloom</title>
<style>body{margin:0;padding:4rem 1.25rem;background:#fff8ef;color:#3b251c;font:1.0625rem/1.65 "DM Sans",system-ui,sans-serif}
main{max-width:36rem;margin:0 auto}h1{font-family:"Playfair Display",Georgia,serif;font-size:2.25rem;line-height:1.15;margin:0 0 1rem}
a{color:#8f5238;font-weight:600}ul{padding-left:1.25rem}</style></head>
<body><main><h1>${title}</h1><p>${escapeHtml(body.message)}</p>${
    errors.length ? `<ul>${errors.map((e) => `<li>${escapeHtml(e)}</li>`).join("")}</ul>` : ""
  }${
    body.ok ? "" : "<p>Your message is still in the form: use your browser's Back button to return to it.</p>"
  }${
    body.ok || errors.length
      ? ""
      : `<p>You can also call <a href="${contact.phone.href}">${contact.phone.display}</a>, <a href="${contact.whatsapp.href}" target="_blank" rel="noopener noreferrer">send a WhatsApp message</a> or email <a href="mailto:${contact.email}">${contact.email}</a>.</p>`
  }<p><a href="/contact">Back to the Contact page</a></p></main></body></html>`;
  return new Response(page, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}

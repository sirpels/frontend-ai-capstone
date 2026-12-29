# Contact form

The Contact page form sends messages by email through [Resend](https://resend.com),
from the Cloudflare Worker that serves the site. No key or address is stored in
this repository or sent to the browser.

## How it works

1. `app/components/ContactForm.jsx` checks the fields (rules shared with the
   Worker in `app/lib/contact.js`) and posts JSON to `/api/contact`.
2. `worker/index.js` routes `/api/*` to the Worker (`run_worker_first` in
   `wrangler.jsonc`); `worker/contact.js` validates the message again, applies
   the spam checks and calls the Resend API.
3. The visitor sees "sent" only when Resend accepts the email and returns its id.
   Otherwise they get a short explanation, their message stays in the form, and
   the phone, WhatsApp and email details are offered instead.

Without JavaScript, the form posts normally and the Worker answers with a small
result page.

Spam and abuse protection: a hidden honeypot field, a minimum fill time, an
Origin check, a 32 KB body limit, and the `CONTACT_RATE_LIMITER` binding (3
messages per visitor per minute). Retries of an unchanged message reuse an
`Idempotency-Key`, so Resend does not deliver it twice.

## Configuration

Set these as **secrets** on the `bakery-website` Worker (Cloudflare dashboard →
Workers & Pages → bakery-website → Settings → Variables and Secrets → Add →
type "Secret"), or with `npx wrangler secret put NAME`:

| Name | Required | Value |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | A Resend API key with sending access. |
| `CONTACT_TO_EMAIL` | Yes | The inbox that receives messages. |
| `CONTACT_FROM_EMAIL` | No | Sender, e.g. `Crumb & Bloom <contact@your-domain>`. Needs a domain verified in Resend. Defaults to `Crumb & Bloom contact form <onboarding@resend.dev>`. |

Do not add them under `vars` in `wrangler.jsonc`: that file is public, and a
var with the same name as a secret replaces it.

Until a domain is verified in Resend, it only delivers mail from
`onboarding@resend.dev` to the email address the Resend account was registered
with, so `CONTACT_TO_EMAIL` must be that address.

Without `RESEND_API_KEY` and `CONTACT_TO_EMAIL`, the form answers "not
connected to an email service yet" and sends nothing.

## Local testing

`npm run build`, then `npx wrangler dev`. For a real send, put the values in
`bakery-website/.dev.vars` (ignored by Git):

```
RESEND_API_KEY=...
CONTACT_TO_EMAIL=...
```

The Vite dev server (`npm run dev`) has no `/api/contact`, so the form reports
an error there.

## Logs

Delivery problems are logged by the Worker (`contact: ...`) with the Resend
status code; see the Worker's Logs tab in the Cloudflare dashboard.

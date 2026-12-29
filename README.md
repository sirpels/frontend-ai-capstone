# Frontend AI Engineering Capstone: Crumb & Bloom

My FlyRank AI Frontend Engineering capstone project: **Crumb & Bloom**, a multi-page website for a fictional artisan bakery, designed and built by **sirpelzbuilds** with AI-assisted development.

> **Crumb & Bloom is not a real bakery.** It is a concept created for this portfolio project. It does not take orders, and its products, details and imagery are for demonstration only.

- **Live website:** https://bakery-website.oluwapelumiganiyu1.workers.dev
- **Project directory:** [`bakery-website/`](bakery-website/)

## Overview

The site presents the bakery's story, menu and contact options in a warm, consistent visual identity (cream, cocoa and terracotta, with serif headings). It is built as a static React Router application, prerendered at build time and served from Cloudflare Workers, with a small Worker endpoint behind the contact form.

## Tech Stack

- React
- JavaScript
- CSS
- Vite
- React Router
- Cloudflare Workers
- Git and GitHub

## Features

- **Responsive multi-page site:** Home, About, Menu and Contact, designed mobile first and checked at phone, tablet and desktop widths.
- **Animations:** page-intro entrances and scroll reveals that replay when content comes back into view. They are built with CSS and a small observer hook, avoid layout shift, and are turned off when the visitor prefers reduced motion.
- **Accessible interactions:** semantic HTML, keyboard navigation with visible focus, a skip link, sufficient colour contrast and screen-reader-friendly headings and links. All content remains readable without JavaScript.
- **Contact form:** labelled fields with client-side and server-side validation, clear sending, success and error states, duplicate-submit prevention, and spam protection (honeypot, timing check and rate limiting). A Cloudflare Worker sends messages through the [Resend](https://resend.com) email API, and credentials are kept as Worker secrets, never in the code.
- **Contact details:** phone, WhatsApp, email and opening hours on the Contact page and in the footer, plus Instagram and X links with icons in the footer.

## Status

- The website has been tested across all pages and screen sizes (layout, accessibility, animations, reduced motion and the contact form's behaviour), and it is deployed to Cloudflare Workers.
- The latest changes are pushed to GitHub, and Cloudflare Workers Builds deploys automatically from `main`.
- **The contact form is implemented and deployed, but real email delivery is not yet configured or verified.** Until the email service is connected, the Contact page says up front that the form cannot deliver messages yet, and a submitted message is reported as not sent, with phone, WhatsApp and email offered instead.

## Remaining Work

- [ ] Configure a Resend account and API key.
- [ ] Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` as Cloudflare Worker secrets.
- [ ] Test actual email delivery from the live website and confirm receipt.
- [ ] Optionally configure a verified sending domain and `CONTACT_FROM_EMAIL`.
- [ ] Once delivery is confirmed, remove the "Email sending is not set up yet" note from the Contact page.

Setup details for the contact form are in [`bakery-website/docs/contact-form.md`](bakery-website/docs/contact-form.md).

## Running Locally

Requires Node.js 22.22 or later.

```bash
cd bakery-website
npm install
npm run dev        # development server
npm run build      # production build (prerendered pages)
npx wrangler dev   # preview the build with the Worker, including /api/contact
```

## License

[MIT](LICENSE)

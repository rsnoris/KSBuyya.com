# KSBuyya.com — SEIPL Website

Node.js + Express + EJS website for **Subramanayya Engineering Infrastructure Private Limited (SEIPL)**, built for the domain **KSBuyya.com**. Business name, branding and content are unchanged from the original design — only the domain has moved.

## Pages
- `/` — Home
- `/about` — About Us
- `/team` — Executive Team
- `/mission` — Mission Statement
- `/services` — Services
- `/clients` — Clients
- `/licenses` — Licenses & Registrations
- `/contact` — Contact Us (enquiry form → opens WhatsApp pre-filled with the message, to +91-9036576742)

## Running locally
```bash
npm install
npm start
```
Then open http://localhost:3000

For auto-reload during development:
```bash
npm run dev
```

## Before you deploy
1. **Logo**: drop your real logo file in `public/images/logo.png` (a placeholder square is included — replace it). It's used in the nav, footer and favicon.
2. **Domain**: site-wide name/phone/domain values live in the `SITE` object at the top of `server.js` — edit them there once rather than hunting through every page.
3. **Contact form**: currently uses a `wa.me` WhatsApp click-to-chat link (the visitor must tap Send in WhatsApp — there's no server-side storage or admin panel). If you want submissions saved to a database with a staff admin panel, that needs a backend (e.g. a simple Express + SQLite/MongoDB setup) — let me know and I can build that out as a next step.
4. **FSSAI**: the Licenses page still has a placeholder line ("Held / applied for") — update with the actual status/number once available.

## Deploying
Any Node host works (Render, Railway, a VPS, etc.). The app listens on `process.env.PORT || 3000`, so most platforms will work with no changes — just set `PORT` if your host requires it.

## Structure
```
server.js              — Express app & routes
views/                 — EJS templates (one per page) + partials (head/nav/footer)
public/css/style.css    — all site styling (black/gold/cream palette)
public/images/          — logo and other static images
```

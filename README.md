# Ghosn Landing Page

The public one-page website for **Ghosn** — Arabic at `/`, English at `/en/`.
It is a fully static site: no sign-in, no API, and `npm run build` outputs plain
HTML/CSS/images to `out/` that any web host or CDN can serve.

## Structure

- `website/` — the Next.js app (this is the whole site)
  - `src/content.ts` — all text for both languages
  - `src/site.config.ts` — contact buttons (WhatsApp / email)
  - `src/components/` — hero, tour, AI chat, and other sections
  - `public/shots/` — screenshots used on the page

## Getting started

```bash
cd website
npm install
npm run dev        # http://localhost:3200 while editing
npm run build      # writes out/ — upload that folder to any web host or CDN
```

## Build-time overrides

Contact details and share links can be overridden at build time without code changes:

```bash
NEXT_PUBLIC_CONTACT_EMAIL=… \
NEXT_PUBLIC_CONTACT_WHATSAPP=9665… \
NEXT_PUBLIC_SITE_URL=https://… \
npm run build
```

- `NEXT_PUBLIC_SITE_URL` makes shared links show the preview image correctly.
- A button shows only for the contact method that is set.

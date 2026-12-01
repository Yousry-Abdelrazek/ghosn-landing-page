# Ghosn website

The public one-page site (Arabic at `/`, English at `/en/`). It is separate from
the app: no sign-in, no API, and it builds to plain static files.

```
npm install
npm run dev        # http://localhost:3200 while editing
npm run build      # writes out/ — upload that folder to any web host or CDN
```

- Text: `src/content.ts` (both languages).
- Contact buttons: WhatsApp and email are in `src/site.config.ts`; a build can override them:
  `NEXT_PUBLIC_CONTACT_EMAIL=… NEXT_PUBLIC_CONTACT_WHATSAPP=9665… npm run build`
- `NEXT_PUBLIC_SITE_URL=https://…` makes shared links show the preview image.
- Screenshots: `public/shots/` (taken from the demo farm at double resolution;
  retake them when the app's screens change).

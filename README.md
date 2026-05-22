# Golden Kingdom

Golden Kingdom is a Phase 1 Vite React foundation for a cinematic Saudi luxury tourism platform by Mohammed Ajmi.

## Run locally

```bash
npm install
npm run dev
```

## Scope

- React, Vite, Tailwind, React Router, Framer Motion, and Lenis.
- English and Arabic with RTL support.
- Home, Regions, Region Detail, VIP Experiences, Booking, Contact, and 404 routes.
- Frontend-only premium inquiry form. No backend is simulated in Phase 1.
- Local visual assets documented in `ASSET_SOURCES.md`.

## Production Setup

- Vercel SPA routing is configured in `vercel.json`.
- GitHub build checks are configured in `.github/workflows/ci.yml`.
- The Vite production build is optimized with manual chunks for React, motion, and smooth scrolling.
- Static metadata files live in `public/robots.txt`, `public/site.webmanifest`, and `public/favicon.svg`.

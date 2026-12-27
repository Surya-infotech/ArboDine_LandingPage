# ArboDine Landing Page (`arbodinelandingpage`)

Public marketing website, SEO landing pages, pricing, owner signup/signin portal, and blog for **ArboDine**, built with React 19, Vite, Material UI, and SCSS.

## Overview
- **Package:** `arbodinelandingpage` (`v1.0.0`)
- **Production Domain:** `https://arbodine.com`
- **Default Vite Port:** `5173`

## Installation
```bash
npm install
```

## Environment Variables (`.env`)
- `VITE_BACKEND_URL` — Backend API base URL (e.g. `http://localhost:8081` or `https://backend.arbodine.com`)
- `VITE_HOST` — Protocol (`http` or `https`)
- `VITE_HOST_URL` — Owner panel host (`arbodine.local` locally or `arbodine.net` in production)
- `VITE_URL` — Sign-in URL
- `VITE_AdminTOKEN_NAME` — Token storage key (`arbodineowner_token`)
- `VITE_DEMO_OWNER_EMAIL` / `VITE_DEMO_OWNER_PASSWORD` — Optional Demo Owner quick-login credentials

## Scripts
- `npm run dev` — Start Vite development server
- `npm run build` — Generate `public/sitemap.xml` (`scripts/generate_sitemap.js`) and build production bundle into `dist/`
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build locally
- `npm run generate-sitemap` — Regenerate `public/sitemap.xml`
- `npm run fetch-keywords` / `npm run seo-audit` — SEO keyword & audit utilities

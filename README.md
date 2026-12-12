# CyberSentinel — Frontend starter

A polished React + TypeScript + Vite cybersecurity dashboard UI. This repository is intentionally frontend-only: it includes a dashboard, URL scanner preview, threat indicator sample feed, local scan history, integration status cards, and responsive layouts.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Environment configuration

Copy `.env.example` to `.env.local` if you are using provider-approved public/client-side credentials. **Do not put private API secrets in `VITE_*` variables**: Vite embeds them in browser code. If Gemini or TinyFish requires a secret key, use the provider's supported secure flow or a server-side proxy. The current app deliberately does not make live API calls; scan results are explicitly labelled preview/simulated.

## Deploy

Import this repository into Vercel or Netlify. Build command: `npm run build`; output directory: `dist`.

## Current scope

- Dashboard and responsive navigation
- Quick URL scan preview with simulated risk score
- Sample threat indicator table
- Local scan history via browser localStorage
- Gemini/TinyFish integration placeholders and status display
- No backend, database, or real threat verdicts included

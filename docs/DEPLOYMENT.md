# Deployment Guide

Lumina is a standard Next.js 15 app and deploys **free** on Vercel in minutes.

## 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Lumina adaptive learning platform"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

## 2. Deploy on Vercel (dashboard)

1. Go to <https://vercel.com/new> and **Import** your GitHub repository.
2. Framework preset is auto-detected as **Next.js**. Leave build settings default:
   - Build command: `next build`
   - Output: `.next`
3. Add an environment variable (optional but recommended):
   - `NEXT_PUBLIC_TEACHER_PASSWORD` = a password of your choice
4. Click **Deploy**. Done — you get a `*.vercel.app` URL.

## 2b. Deploy with the Vercel CLI

```bash
npm i -g vercel
vercel            # first run: link/create the project (follow prompts)
vercel --prod     # promote to production
```

Set the env var via CLI if you didn't in the dashboard:

```bash
vercel env add NEXT_PUBLIC_TEACHER_PASSWORD production
```

## 3. Environment variables

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_TEACHER_PASSWORD` | Gate for `/teacher` dashboard | `admin123` |

> ⚠️ This is a **client-side** gate suitable for a classroom demo. For real
> multi-user auth, put the teacher area behind a proper auth provider
> (e.g. Supabase Auth, Auth.js) and a server route.

## 4. PWA / offline

The app ships a service worker (`public/sw.js`) and manifest
(`public/manifest.webmanifest`). It registers **only in production**, so after
deploying, the app is installable ("Add to Home Screen") and works offline for
previously visited pages.

## 5. Data persistence note

All student data, results, and the question bank live in the browser's
`localStorage`. Data is **per-device**. Teachers can **Export JSON** from the
dashboard to back up or move data, and **Import JSON** to restore it. To share
data across devices, migrate the store to a database (see README → *Migrating*).

## Troubleshooting

- **Build fails on Vercel but works locally** — ensure your Node version matches
  (project tested on Node 20/22). Set it in Vercel → Settings → General.
- **Charts not rendering** — Recharts requires a client component; all chart
  wrappers are already `"use client"`.
- **Teacher password not applied** — env vars prefixed `NEXT_PUBLIC_` are
  inlined at build time; redeploy after changing them.

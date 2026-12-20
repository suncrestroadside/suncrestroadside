# Suncrest Roadside Services website

Mobile-first Next.js site: Home (photo carousel, services, call buttons), Services, Reviews, Privacy/Terms. Customers request service by **phone call only**. No forms, no email sending, no database.

## Run locally
```
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```
Checks: `npm run typecheck && npm run lint && npm run build`. Smoke tests: `npx playwright install chromium` once, then `npm run test:e2e`.

## Environment variables (all optional but recommended; see `.env.example`)
`NEXT_PUBLIC_DISPATCH_PHONE`, `NEXT_PUBLIC_SERVICE_AREA`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_ID` (Google tag), `NEXT_PUBLIC_GOOGLE_BUSINESS_URL` (reviews button).

## Deploy (Vercel)
1. Push the repo to GitHub.
2. In Vercel: Add New Project, import the repo, add the env vars above, Deploy. Pushes to `main` auto-deploy.
3. Add the custom domain in Vercel (Settings, Domains) and set `NEXT_PUBLIC_SITE_URL`.
Note: Vercel Hobby is for non-commercial use; use Pro for a business site.

## Where things live
- `src/data/services.ts` services + prices; `src/data/reviews.ts` real reviews only; `src/data/gallery.ts` carousel photos
- `src/app/*` pages; `src/components/*` UI; `src/lib/site.ts` business name/phone
- `docs/` requirements, plan, architecture, progress, open owner questions

## Add a feature
Add it as tasks in `docs/progress.md` with acceptance criteria, build, run checks. (Online request form, Towbook and Square integration were built and then removed on 2026-12-20; see git history before commit "Phone-only site".)

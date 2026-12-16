# Suncrest Roadside Services website

Mobile-first Next.js site: Home (photo carousel, services, call button), Services, Request form, Reviews, Privacy/Terms. Requests are emailed to dispatch (Towbook integration is deferred; see `docs/progress.md` T6/T7).

## Run locally
```
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```
Checks: `npm run typecheck && npm run lint && npm run build`. Smoke tests: `npx playwright install chromium` once, then `npm run test:e2e`.

## Environment variables
See `.env.example`. Required in production:
- `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_DISPATCH_PHONE`, `NEXT_PUBLIC_SERVICE_AREA`
- Request form: `RESEND_API_KEY`, `DISPATCH_EMAIL`, `DISPATCH_FROM_EMAIL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` (the form rejects submissions in production without Turnstile)
- Optional: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GOOGLE_BUSINESS_URL`, `TOWBOOK_*` (not used yet)

## Deploy (Vercel)
1. Push the repo to GitHub.
2. In Vercel: Add New Project, import the repo, add the env vars above, Deploy. Pushes to `main` auto-deploy.
3. Add the custom domain in Vercel (Settings, Domains) and update `NEXT_PUBLIC_SITE_URL`.
Note: Vercel Hobby is for non-commercial use; use Pro for a business site.

## Where things live
- `src/data/services.ts` services + prices; `src/data/reviews.ts` real reviews only; `src/data/gallery.ts` carousel photos
- `src/app/*` pages; `src/app/api/request/route.ts` request API (validation, spam checks, email)
- `src/lib/*` validation, rate limit, Turnstile, Resend email, Towbook stub
- `docs/` requirements, plan, architecture, progress, open owner questions

## Add a feature
Add it as tasks in `docs/progress.md` with acceptance criteria, build, run checks.

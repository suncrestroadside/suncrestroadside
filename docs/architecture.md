# Architecture

## Stack
Next.js (App Router, TypeScript), Tailwind CSS, Vercel hosting. No database. Server-side route handlers for Towbook, Square, email. Email via Resend (free tier) for the dispatch fallback. Spam protection via Cloudflare Turnstile (free) + honeypot + simple per-IP rate limit. Exact package versions checked at install time. Any other package/service needs approval.

## Routes
- `/` Home
- `/services` Services (each card links to `/request?service=<slug>`)
- `/request` Request form (client form, posts to API)
- `/request/confirmation` Confirmation (call number, dispatch phone)
- `/privacy`, `/terms`
- `POST /api/request` validate (hand-written `validateRequest`, no zod) -> verify Turnstile -> create Towbook call -> on failure email dispatch
- `GET /api/pay/[id]` or static Square payment link page (decided in the Square task)

## Service-selection handoff
Services defined once in `src/data/services.ts` (slug, name, description, image). Services page links with `?service=slug`; request form reads it, validates against the list, allows change.

## Towbook
Server-only client in `src/lib/towbook.ts`. First task: spike to verify API access and what it supports (call creation, location-link SMS). If unsupported, fall back to email-to-dispatch (and Towbook email intake if available) and tell the owner. Payload mapping documented in the file.

## Square / payment
Payment is upfront by card via Square, handled by Towbook (it sends the customer a text link for location + payment). Our site does not take payments or hold Square credentials. Fixed prices shown from `src/data/services.ts`; battery shows a "depends on battery" note. (Supersedes the earlier Square-link/Venmo/Cash App design.)

## Location
GPS button (browser geolocation) giving coordinates plus a typed-address fallback. Sent only to Towbook/dispatch, never stored or logged by us.

## Images
Static files in `public/` via `next/image`; placeholders until real photos arrive.

## Security
No secrets in client code; Towbook/Square/Resend/Turnstile secrets server-side only. Server-side validation, rate limiting, no PII in logs, security headers.

## Env vars (`.env.example`)
TOWBOOK_API_KEY, TOWBOOK_BASE_URL, SQUARE_ACCESS_TOKEN, SQUARE_ENV, SQUARE_PAYMENT_LINK_URL (generic, no-service fallback), SQUARE_LINK_TIRE_CHANGE / _BATTERY_INSTALLATION / _FUEL_DELIVERY / _LOCKOUT / _JUMPSTART (one fixed-amount Square link per service), VENMO_HANDLE, CASHAPP_HANDLE, NEXT_PUBLIC_GA_ID, NEXT_PUBLIC_GOOGLE_BUSINESS_URL, RESEND_API_KEY, DISPATCH_EMAIL, DISPATCH_FROM_EMAIL (verified Resend sender, required in production), NEXT_PUBLIC_SERVICE_AREA, NEXT_PUBLIC_DISPATCH_PHONE, NEXT_PUBLIC_TURNSTILE_SITE_KEY, TURNSTILE_SECRET_KEY, NEXT_PUBLIC_SITE_URL.

## Deployment
GitHub repo -> Vercel auto-deploy; env vars set in Vercel; custom domain by owner.

## Monthly cost
Vercel Hobby $0 (Pro $20 if commercial terms require it; commercial use technically needs Pro), Resend $0, Turnstile $0, Towbook existing plan, Square fees ~2.9% + 30c per payment. Domain ~$1-2/mo. Estimate: $0-22/mo plus payment fees.

## Tailwind integration
`@tailwindcss/turbopack` (installed by the official create-next-app Tailwind template) is the Tailwind build plugin, part of the approved Tailwind CSS choice.

## UPDATE 2026-12-20: phone-only
No API routes, request form, email, Towbook or payment code remain. Site is static pages; env vars are only NEXT_PUBLIC_DISPATCH_PHONE, NEXT_PUBLIC_SERVICE_AREA, NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_GA_ID, NEXT_PUBLIC_GOOGLE_BUSINESS_URL. Cost: domain + Vercel (Pro for commercial use). Sections above about the request flow, Towbook, Square, email and Turnstile are historical.

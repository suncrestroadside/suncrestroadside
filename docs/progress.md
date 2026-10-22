# Progress

**NEXT STEP:** T10

## Tasks
- [x] T1 Setup: Next.js + TS + Tailwind, scripts `typecheck`/`lint`/`build`, `.env.example`, shared layout (header w/ tap-to-call, footer). AC: all three checks pass; layout renders on 375px.
- [x] T2 Home page (service area text is a placeholder until owner supplies it via NEXT_PUBLIC_SERVICE_AREA). AC: business name, 24/7 + area, tap-to-call button, links to Services/Request; mobile-first.
- [x] T3 Services data + Services page. AC: 5 services from `services.ts` with description + placeholder image; Deka logo placeholder on battery; no prices.
- [x] T4 Request form UI + prefill. AC: `?service=slug` preselects; fields name/phone/service/vehicle/location/notes; validation messages; GPS button + typed address fallback.
- [x] T5 `POST /api/request` with validation, Turnstile, honeypot, rate limit. AC: invalid/spam rejected; valid returns 200 (Towbook stubbed).
- [ ] T6 (BLOCKED: needs owner Towbook credentials/docs; skipped for now) Towbook spike. AC: documented in `docs/towbook.md` what the API allows (needs owner's credentials); decision on fallback.
- [~] T7 (email fallback + confirmation page DONE; real Towbook call creation pending T6) Towbook integration + email fallback. AC: valid request creates call (or sends dispatch email on failure); confirmation page shows call number + dispatch phone.
- [x] T8 Square payment (after service). AC: payment link/page works in sandbox; amount not client-controlled.
- [x] T9 Privacy + Terms pages (SMS consent text) and footer links. AC: pages exist, linked, consent shown on form.
- [ ] T10 Playwright smoke suite (3-5 tests). AC: mobile pages load, prefill works, validation, submit (mocked), payment page reached.
- [ ] T11 Polish: SEO/meta, favicon, accessibility pass, Lighthouse mobile >= 90, security headers.
- [ ] T12 Deploy to Vercel + README. AC: live URL works; README per CLAUDE.md.

## Open items before launch
- Owner: dispatch phone/email, verified Resend sender, service area, real photos, Deka logo permission, Square payment link, Turnstile keys.
- Owner: Towbook API access (T6). Until then requests go to dispatch by email.
- Legal pages are draft templates: have them reviewed. Decide on a required SMS-consent checkbox (TCPA) and reconcile SMS wording with what Towbook actually sends.

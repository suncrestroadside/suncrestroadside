# Progress

**NEXT STEP:** T12 deploy (owner creates GitHub + Vercel accounts; Towbook deferred; Next 16.4.6 upgrade pending OK)

## Tasks
- [x] T1 Setup: Next.js + TS + Tailwind, scripts `typecheck`/`lint`/`build`, `.env.example`, shared layout (header w/ tap-to-call, footer). AC: all three checks pass; layout renders on 375px.
- [x] T2 Home page (service area text is a placeholder until owner supplies it via NEXT_PUBLIC_SERVICE_AREA). AC: business name, 24/7 + area, tap-to-call button, links to Services/Request; mobile-first.
- [x] T3 Services data + Services page. AC: 5 services from `services.ts` with description + placeholder image; Deka logo placeholder on battery; no prices.
- [x] T4 Request form UI + prefill. AC: `?service=slug` preselects; fields name/phone/service/vehicle/location/notes; validation messages; GPS button + typed address fallback.
- [x] T5 `POST /api/request` with validation, Turnstile, honeypot, rate limit. AC: invalid/spam rejected; valid returns 200 (Towbook stubbed).
- [ ] T6 (Towbook confirmed to have API access; BLOCKED only on API docs + key from owner) Towbook spike. AC: documented in `docs/towbook.md` what the API allows (needs owner's credentials); decision on fallback.
- [~] T7 (email fallback + confirmation page DONE; real Towbook call creation pending T6) Towbook integration + email fallback. AC: valid request creates call (or sends dispatch email on failure); confirmation page shows call number + dispatch phone.
- [x] T8 Square payment (after service). AC: payment link/page works in sandbox; amount not client-controlled.
- [x] T9 Privacy + Terms pages (SMS consent text) and footer links. AC: pages exist, linked, consent shown on form.
- [x] T10 Playwright smoke suite (3-5 tests). AC: mobile pages load, prefill works, validation, submit (mocked), payment page reached.
- [x] T11 (security headers, robots, sitemap, metadataBase; a11y pass partial, Lighthouse not run) Polish: SEO/meta, favicon, accessibility pass, Lighthouse mobile >= 90, security headers.
- [ ] T12 Deploy to Vercel + README. AC: live URL works; README per CLAUDE.md.

## Proposed new tasks (approved 2026-10-27, built; need owner price list, handles, IDs)
- [x] T13 Fixed prices per service in `services.ts`, shown on Services page and request form. AC: price from server-side data only; needs owner's price list.
- [x] T14 Pay-upfront flow: after request, show amount + pay options (Square link, Venmo, Cash App handles) before/with confirmation. AC: amount derived server-side from service; confirmation text explains dispatch starts after payment.
- [x] T15 Required SMS-consent checkbox on the form, sent with the request. AC: cannot submit unchecked; server rejects without it.
- [x] T16 Google marketing: GA4/Ads tag (consent-aware) + Google Business Profile link. AC: needs approval and IDs from owner.

- [x] T17 Reviews page `/reviews` + home teaser, data in `src/data/reviews.ts` (empty until real reviews supplied; never fabricated). Ref site uses a Trustindex Google widget.

- [x] T18 Home redesign per owner reference (igwtowing.com): sticky call bar, scroll-snap photo carousel (no autoplay, placeholder photos), reviews button, heading block, service cards; added Tire plug service (price TBD); header call button moved to call bar.

## Open items before launch
- ALL owner questions live in `docs/questions-for-owner.md`.
- Owner: dispatch phone/email, verified Resend sender, service area, real photos, Deka logo permission, Square payment link, Turnstile keys.
- Owner: Towbook API access (T6). Until then requests go to dispatch by email.
- Legal pages are draft templates: have them reviewed. Decide on a required SMS-consent checkbox (TCPA) and reconcile SMS wording with what Towbook actually sends.

## 2026-11-30 changes
- Prices set (tire 84.99, fuel/lockout/jumpstart 65, battery varies). Payment is now Towbook-driven Square (upfront). Venmo/Cash App dropped; request form location is now optional (Towbook text link collects it).
- TODO cleanup (needs user OK to delete, blocked by safety check): `src/app/pay/` and `src/components/PaymentOptions.tsx` are now unused; then trim `src/lib/payment.ts` to `findService` + `formatPrice`.
- Security: `npm audit` flags next@16.4.2; patch 16.4.6 available. Awaiting user OK to upgrade.

- 2026-12: Owner decision: HOST FIRST, Towbook integration deferred (T6/T7 Towbook half on hold). Requests go to dispatch by email via Resend.

# Progress

**NEXT STEP:** photos (owner sending), connect GitHub auto-deploy in Vercel, Zoho email, Pro plan, legal review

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
- [x] T12 (DONE 2026-12-28: live at suncrestroadside.com via Vercel CLI; auto-deploy from GitHub still to connect) Deploy to Vercel + README. AC: live URL works; README per CLAUDE.md.

## Proposed new tasks (approved 2026-10-27, built; need owner price list, handles, IDs)
- [x] T13 Fixed prices per service in `services.ts`, shown on Services page and request form. AC: price from server-side data only; needs owner's price list.
- [x] T14 Pay-upfront flow: after request, show amount + pay options (Square link, Venmo, Cash App handles) before/with confirmation. AC: amount derived server-side from service; confirmation text explains dispatch starts after payment.
- [x] T15 Required SMS-consent checkbox on the form, sent with the request. AC: cannot submit unchecked; server rejects without it.
- [x] T16 Google marketing: GA4/Ads tag (consent-aware) + Google Business Profile link. AC: needs approval and IDs from owner.

- [x] T17 Reviews page `/reviews` + home teaser, data in `src/data/reviews.ts` (empty until real reviews supplied; never fabricated). Ref site uses a Trustindex Google widget.

- [x] T18 Home redesign per owner reference (igwtowing.com): sticky call bar, scroll-snap photo carousel (no autoplay, placeholder photos), reviews button, heading block, service cards; added Tire plug service ($89); header call button moved to call bar.

## Open items before launch (phone-only site)
- ALL owner questions live in `docs/questions-for-owner.md` (see its 2026-12-20 update).
- Owner: GitHub + Vercel accounts, domain connected, service-area text, photos (1200x500), tire plug + battery prices, Deka permission, Google Business link / tag ID, legal page review.
- T12 acceptance: set NEXT_PUBLIC_DISPATCH_PHONE in Vercel and verify every call button dials the real number; confirm Terms wording (card payment arranged by phone) with the owner.

## 2026-11-30 changes
- Prices set (tire 84.99, fuel/lockout/jumpstart 65, battery varies). Payment is now Towbook-driven Square (upfront). Venmo/Cash App dropped; request form location is now optional (Towbook text link collects it).
- Security: `npm audit` flags next@16.4.2; patch 16.4.6 available. Awaiting user OK to upgrade.

- 2026-12: Owner decision: HOST FIRST, Towbook integration deferred (T6/T7 Towbook half on hold). Requests go to dispatch by email via Resend.

- 2026-12-20: Owner decision: PHONE CALLS ONLY. Removed request form, /request, confirmation, /pay, request API, Resend/Turnstile/rate-limit/validation, Towbook stub. T4-T8 and T13-T15 superseded (recoverable from git history). Call buttons replace all "Request" buttons. Privacy/Terms rewritten for no data collection. No accounts needed for Resend/Turnstile.

- 2026-12-28: Prices: tire change/fuel/lockout/jumpstart $75, tire plug $89, battery varies. Service area ZIPs added (Lynchburg/Forest + Roanoke) in src/data/service-area.ts. Site is LIVE at suncrestroadside.com (Vercel, manual deploy). Photos due next day.
- 2026-12-28: ZIP checker + chips on home (src/components/ZipChecker.tsx). Next.js 16.4.6 + audit fix applied, 0 vulns.
- 2026-12-28: static ZIP map (src/components/ZipMap.tsx, data from Census ZCTA in src/data/zip-shapes.ts); PO-box ZIPs 24505/24506/24513/24514 have no shape.
- 2026-12-28: Panel redesign (5 reviewers, voted): hero-first home, CallButton + mobile bottom call bar, wider desktop, green covered map, focus rings, SEO/JSON-LD/OG image, placeholder photos hidden until real ones are added (src/data/gallery.ts, src/data/services.ts image paths).

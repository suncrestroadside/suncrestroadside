# Plan: Suncrest Roadside Services website

**Goal:** Let a stranded driver on a phone request roadside help in under a minute; dispatch gets the request in Towbook.

**Users:** (1) stranded customer, mostly mobile, weak signal; (2) dispatcher/owner receiving requests.

## MVP
- Home: business name, 24/7 + service area, big tap-to-call, links to services and request.
- Services: tire change, battery installation (Deka), fuel delivery, lockout, jumpstart. Each has description, photo placeholder, "Request this service" button that prefills the request page. No prices ("call for quote").
- Request: name, phone, service (prefilled/selectable, one per request), vehicle (year/make/model), location (GPS button or typed address), notes. Spam protection. Submit creates the call in Towbook, which texts the location link. Confirmation screen with call number.
- Fallback: if Towbook fails, email dispatch and show the dispatch phone number.
- Payment: after service via Square link/payment page (sent by dispatch or linked after confirmation).
- Privacy policy and terms pages (incl. SMS consent). Mobile-first, accessible, fast.

## Key flows
1. Home -> Services -> "Request this service" -> Request (prefilled) -> submit -> confirmation.
2. Home -> tap-to-call.
3. Dispatch -> Square payment link after service.

## Out of scope (v2)
Motor club/insurance logos page, live ETA/tracking, tips, online pricing/quotes, multi-service requests, accounts, admin dashboard.

## Success criteria
Request submit works on a phone in <60s; Towbook call is created (or fallback email fires); Square payment completes in sandbox; Lighthouse mobile performance/accessibility >= 90.

## Assumptions
Towbook API access exists (to verify first, task 1 of integration); real photos, Deka logo permission, ZIP list, dispatch phone/email supplied later; Vercel hosting; no database.

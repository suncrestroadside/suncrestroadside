# Owner answers (2026-10-27)

1. Dispatch phone: (434) 363-5623 (in .env.local; set in Vercel at deploy).
2. Business email: company email for "Suncrest Roadside Services" to be created (draft/placeholder for now). Domain not chosen yet.
3. Coverage: by ZIP codes (placeholder until list supplied). Also wants Google Business / Google Ads marketing integration.
4. Towbook: owner will provide login/API access later (put secrets in .env.local / Vercel env only, never in chat or git).
5. Payment: Square, Venmo, Cash App. Pay UPFRONT. Standard (fixed) amounts per service.
6. Free-tier check on third-party accounts: owner to verify.
7. Domain: owner to buy; wants suggestions.
8. Photos: owner will send.
9. Deka logo permission: waiting.
10. Service descriptions: owner will review.
11. Pricing: fixed rate (supersedes "call for quote").
12. Business/license number: later.
13. SMS from Towbook: yes; required consent checkbox OK.
14. Legal pages: owner will get reviewed/example.
15. Motor club page: not needed now; maybe AAA logo only.

## Plan changes this implies (need approval)
- Prices become visible per service (fixed rate) and payment moves BEFORE dispatch (pay upfront).
- Venmo/Cash App have no card-style checkout API; use their pay links/handles shown after the request (manual confirm by dispatch).
- Google marketing: Google Analytics/Ads tag + Google Business Profile link; needs a new third-party script.

## Round 2 (2026-11-30) — supersedes earlier payment/pricing answers
- Prices: tire change $84.99; fuel delivery $65; lockout $65; jumpstart $65; battery installation varies by battery (dispatch confirms).
- Towbook autopopulates the call from the selected service; Towbook sends the customer the location input + Square payment link. Towbook HAS API access.
- Payment: upfront, card via Square only (Venmo / Cash App dropped). Handled through Towbook, not our own Square links.
- Free tiers where possible; Vercel Hobby is non-commercial, so Pro needed at launch.
- Service copy: we write it, owner reviews. Business/license number and motor club page: not needed.
- Later: email/domain, ZIP list, accounts, photos, Deka, Google IDs, Business Profile link, legal pages.

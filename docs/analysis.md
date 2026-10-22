# Requirements analysis (summary; subagent could not write the full file)

## Top issues
1. Towbook integration unverified (API for call creation / location SMS unknown); no fallback.
2. Square payment timing/pricing undefined; form -> wait for link -> pay is too many steps for a stranded user.
3. Location capture vague: no sender/timing for link, no typed-address fallback, no vehicle fields, no tap-to-call.
4. Missing: service area, hours, ETA expectation, SMS/email confirmation.
5. Missing: Deka logo / photo permissions, privacy + terms (SMS consent), spam protection, accessibility, weak-connection performance, SEO, analytics.

## Scope
- MVP: Home, Services (5 services, select -> prefill), Request page, Towbook, GPS/typed location, Square.
- v2: motor club / insurance logos page, live ETA, tips.

## Owner decisions (GATE 1: all defaults approved)
1. 24/7; coverage by list of ZIPs/counties.
2. Assume Towbook API access; email/SMS fallback to dispatch.
3. Payment after service via Square link.
4. No prices shown ("call for quote").
5. Towbook texts the location link right after call creation.
6. Placeholder photos/logos at launch.
7. One service per request.
8. Fallback goes to the main dispatch line and email (values TBD).

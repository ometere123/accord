# Accord continuation checkpoint

## Current source state

- Branch: `work`; starting commit `3198d9b`.
- The existing product is preserved. Resumed changes add a conservative, tested French/Nigerian Pidgin written-phrase normalizer, signed visitor sessions, visitor-scoped cache keys, atomic Redis provider reservations, and a synthetic-only Gemini Demo route.
- `scripts/check.sh` passed after the resumed code changes: 38 Vitest checks, 16 Playwright/Chromium checks, TypeScript, ESLint, and production build. Desktop and 390px mobile screenshots are `evidence/evolution-desktop.png` and `evidence/evolution-mobile.png`.
- The multilingual written parser passed seven manually authored narrow cases; this is not broad language coverage. See `docs/multilingual-evaluation.md`.

## Provider and privacy ledger

- Historical development Gemini allowance was 13/20 attempts. This work attempted three synthetic audio calls that returned HTTP 200 from `gemini-transcribe-1`, plus one direct client request that returned no HTTP response and is counted conservatively. Current cumulative development budget: 17/20, with 3 attempts left.
- Raw word error rates on the synthetic English, French, and Nigerian Pidgin samples were 33.3%, 48.6%, and 31.0%. French buyer attribution was missing. No ambiguity/false-positive or end-to-end discrepancy evaluation exists. Do not advertise automatic transcription.
- Google Free Tier terms prohibit confidential/personal information. No real supplier evidence or audio may be sent. Use only fixed synthetic demo evidence for live calls. Billing is disabled per owner.
- Historical Monid use remains $0.004/$0.05; no resumed Monid calls or spend. Keep the public production Monid route disabled.
- New transcription response tokens were not recorded. Historical known tokens remain 14,518 across nine prior calls; not a total.

## Deployment state and next action

- Public site: `https://accord-preview.vercel.app`; last verified production build was `dpl_ACYGBf2DrrNen4DNpttSxpd8u3oW`.
- Vercel production now has the existing Gemini and Upstash secrets server-side and strict caps: 3 per visitor/day, 20 global/day, 50 cumulative. The fixed synthetic Demo flag is on; private review and Monid flags are off. Values were not decrypted or exposed.
- Next: finalize docs/progress, commit and push `work`; deploy Production from the pushed commit; verify Home, mobile layout, two distinct fixed-synthetic live OpenUI compositions and validated actions in Chromium; repeat one case and verify cache hit/no additional provider reservation. Record production attempt count separately. If the provider or Redis guard fails, turn off `ACCORD_DEMO_GENERATION_ENABLED` and leave recorded Demo working.
- Do not deploy or enable private evidence, Monid, or audio provider routes. Do not submit the hackathon entry or publish posts.

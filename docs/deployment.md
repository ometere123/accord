# Production deployment and rollback

## Release shape

Accord is public at https://accord-preview.vercel.app. Recorded synthetic examples are available without provider calls. The optional live Gemini route accepts only two fixed fictional cases after explicit consent; uploaded or pasted supplier evidence cannot reach that route. Google Free Tier is documented at $0, but may use inputs and outputs to improve services and human reviewers may inspect them. Google's Unpaid Services terms prohibit sensitive, confidential or personal information, so Accord's private-evidence Gemini review route remains disabled. Monid is disabled in production. Provider credentials remain server-side and are never placed in `NEXT_PUBLIC_*` variables.

Vercel project: `accord-preview` (`prj_hGDXkGO1GvZsQjp1TkMfveHPv1wK`). Production Gemini and Upstash credentials were configured server-side without decrypting or exposing values. Production flags: `ACCORD_DEMO_GENERATION_ENABLED=true`, `ACCORD_LIVE_ENABLED=false`, `ACCORD_GEMINI_PRIVATE_DATA_ALLOWED=false`, `ACCORD_MONID_ENABLED=false`, `ACCORD_UI_PROVIDER=gemini`. Provider attempt caps: 3 per signed visitor/day, 20 global/day, 50 cumulative. Preview remains SSO-protected; production serves the public product.

## Current clarity release

Deployment `dpl_2R7G1mFY1DS9GuZR5X2mfJFnmyj8` is READY from commit `c0347ad`. Public `/` and `/demo` returned 200 in Chromium at desktop and 390px widths; no horizontal overflow was observed, and the recorded OpenUI discount action selected evidence at both sizes. Provider API calls were blocked for this smoke test. See `evidence/production-clarity-*.png`. A separate production fictional workflow check passed at both widths, covering evidence, selection, draft, unresolved change and corrected invoice with provider APIs blocked. Live generation and expanded production error states were not repeated.

## Earlier deployed release and verification

- Deployment `dpl_E5fgujFs5jgReBkfRRbLrMyJMt5o`, commit `62d1b29f727632be5fa7ed474165ac4d39f442b5`, target Production, state READY.
- Public `/` and `/demo` returned HTTP 200. Installed Chromium exercised two distinct fixed-synthetic live OpenUI compositions. The original invoice case's supported discount action selected a locally validated finding; the supplier-only delivery proposal case opened cited evidence and preserved unresolved status.
- Repeating the same case as the same signed visitor returned `x-accord-cache: hit`, so no provider reservation was needed on replay. Five production attempts are recorded conservatively, including two earlier incomplete browser runs: 5/50 lifetime and 5/20 daily; no visitor exceeded 2/3. Provider token usage was not retained. No private documents or audio were sent.
- Screenshots: `evidence/production-live-openui-desktop.png`, `evidence/production-live-openui-unaccepted.png`, `evidence/production-live-openui-mobile.png`; the earlier no-spend recorded-demo images are `evidence/production-desktop.png`, `evidence/production-demo.png`, and `evidence/production-mobile.png`.
- Mobile viewport was 390px with no horizontal overflow. The sample selector wraps vertically at that width. Browser tests, domain tests, typecheck, lint and production build passed with `scripts/check.sh` on this source revision before deployment.
- Live production behavior proves Redis-backed reservations and cache replay work for these requests. Cap saturation, unique-request concurrency stress and production failure injection were not performed; local direct Upstash networking did not permit a separate shell validation. Do not generalize beyond observed requests.

## Configuration and rollback

Keep project SSO protection scoped to Preview. Do not enable the private review or Monid routes. For rollback, use Vercel Deployments for `accord-preview`, promote the prior known-good production deployment, preserve previous deployments and Preview protection, then confirm `/` and `/demo`. Keep paid routes disabled.

## Known limits

Local OCR and selectable-text PDF extraction require human review. Physical camera hardware was not independently tested. Audio can be recorded or played locally, with editable manual transcript entry; automated transcription is not shipped. Three synthetic Gemini audio transcriptions had raw WER of 31–49%, and French omitted buyer attribution. Private audio and supplier data must not be sent to Gemini Free Tier. Monid previously extracted two synthetic PDFs with OCR off at $0.002 each ($0.004 total); Monid is not enabled publicly. No customer study, external security audit, real purchase, or savings measurement is claimed.

# Accord continuation checkpoint

## Current verified revision

- Branch `work`, commit `62d1b29f727632be5fa7ed474165ac4d39f442b5` (production release); latest source work is pushed.
- `scripts/check.sh` passed: 38 Vitest tests, 16 Playwright/Chromium tests, typecheck, lint, and production build. Desktop/mobile local evidence is in `evidence/evolution-desktop.png` and `evidence/evolution-mobile.png`.
- Seven independently authored French, Nigerian Pidgin and mixed-language written-evidence cases passed the narrow deterministic oracle. This does not establish general language competence.
- Two fixed synthetic production Demo cases completed live OpenUI streams and validated actions. A same-signed-visitor replay hit the cache. Production is live at https://accord-preview.vercel.app; deployment `dpl_E5fgujFs5jgReBkfRRbLrMyJMt5o`.

## Resource ledger

- Development Gemini: 17/20 attempts; 3 remain. Audio tests were three successful synthetic calls plus one no-response attempt counted conservatively. Historical known token usage is 14,518 across nine requests; later calls have no retained token accounting.
- Production synthetic Demo: five provider attempts counted conservatively, two distinct completed compositions, each with a validated action. The same-visitor replay was a cache hit. This is 5/50 cumulative and 5/20 daily maximum; no visitor exceeded 2/3 daily. Provider tokens were not retained. Free Tier, no purchase; owner confirmed billing disabled.
- Monid cumulative: $0.004/$0.05, including $0 during this resumed work. Production Monid route remains off.
- Google Free Tier terms prohibit sensitive/confidential/personal information. The live route only accepts fixed fictional Demo inputs; private conversation and invoice review stays off.
- Synthetic audio WER was English 33.3%, French 48.6%, Pidgin 31.0%; French buyer attribution was missing. Automated transcription is not shipped or advertised. Manual editable transcript entry remains available.

## Release safeguards and evidence

- Production secrets are server-side; their values were not read or printed. `ACCORD_DEMO_GENERATION_ENABLED=true`; private review, Monid and unrestricted paid paths remain disabled. Caps are 3 signed visitors' provider requests/day, 20 global/day, 50 lifetime, with Redis reservations and visitor-scoped caching.
- Browser evidence: `evidence/production-live-openui-desktop.png`, `evidence/production-live-openui-unaccepted.png`, `evidence/production-live-openui-mobile.png`. Public `/` and `/demo` returned HTTP 200. The mobile capture is 390px wide with no horizontal overflow; some sample-selection buttons wrap vertically.
- Production Redis reservation and replay behavior is verified by actual requests. Limit saturation, unique-request concurrency stress, and failure injection were not tested against production. Local direct Upstash shell networking was unavailable; do not claim those stronger checks.
- Monid synthetic PDF integration previously returned $0.002/run twice; OCR was off and extracted text fed the comparison. No additional Monid spend occurred.

## Next step

Review the evidence and submission materials, then verify the official Burn The Chat deadline, eligibility, exact submission fields, destination and status from an authoritative event source. Do not submit, publish social posts, expose private evidence to Gemini, enable production Monid, or expand scope without the required authorization. Record the official-rule source and date. If competition submission requires owner action, present the ready package for review.

## Cloud continuation: navigation and plain language

- Starting point: clean `work` at `a259171`. Updated navigation to Home, New Review, Findings, Corrections and Demo; simplified homepage and clarified the public private-record restriction. Existing deterministic logic, provider gates and counters were not changed.
- On an isolated copy, the updated navigation and homepage passed typecheck, lint, 38 unit tests, 16 Playwright tests and a production build with provider credentials removed. A subsequent privacy-copy clarification passed 10 focused Playwright tests. Existing evidence remains untouched.
- Recorded budgets remain development Gemini 17/20 attempts, production Demo 5/50 lifetime (daily count is historical), and Monid $0.004/$0.05. No provider requests were made during this continuation.
- No authoritative Burn The Chat event page or deadline has been identified; the owner was asked for its URL. Do not submit until requirements are confirmed and submission is authorized. Minimized business facts are not assumed safe to send to Google Free Tier. Monid remains limited to the historical public example.
- All 16 Playwright tests also passed at 390 × 844 in the isolated copy with providers disabled.

## Production clarity release

- Production deployment `dpl_2R7G1mFY1DS9GuZR5X2mfJFnmyj8` is READY from `c0347ad29649a36ff0596aded205b374f788e359`. Public `/` and `/demo` returned 200 in Chromium at 1440px and 390px, without authentication or horizontal overflow; the saved OpenUI discount action selected evidence at both widths. Provider API calls were blocked during this check. Screenshots: `evidence/production-clarity-{1440,390}-{home,demo}.png`.
- Official event rules, eligibility, submission fields, deadline and submission status remain unverified; requested the organizer URL from the owner. No submission or social post was made. Further live generation, provider-error monitoring and expanded production error-state checks remain outstanding.
- Production fictional workflow passed at 1440px and 390px with provider API routes blocked: original invoice, evidence inspection, selection, correction draft, unresolved supplier change and corrected invoice. No live generation was repeated.

## Official rules and safe error checks — 19 December 2026

- Official [rules](https://www.burnthechat.com/rules/) and [submission page](https://www.burnthechat.com/submissions/) specify Application track, 18+ eligibility, project fields, demo video and public tagged X/LinkedIn post. Deadline 20 December 23:59 PT / 21 December 08:59 WAT. The public repository and field drafts are in `docs/submission-package.md`. Account-specific status is unverified.
- Production review and Monid routes returned disabled 503, and the unsigned demo route returned 401, before any provider or Redis reservation. A simulated session failure displayed an error and preserved the saved OpenUI action. Direct Node fetch was blocked by outbound proxy; curl checks succeeded. No live provider calls or new spending.
- OpenUI creates meaningful, validated interactive controls for two fixed fictional live cases; customer reviews are local, and saved responses are explicitly labelled. Monid previously extracted a public synthetic PDF; its public-URL requirement and unverified private-document terms make it unsuitable for private production use without further authorization and design.
- Owner must review and upload the narrated 1080p demo to YouTube/Loom, supply identity and publicly tagged post, and authorize submission. Do not publish or submit automatically.
- A 59.8-second 1080p narrated video, SRT, thumbnail and editable source are in `/workspace/scratch/accord-launch/`. No video or social post has been published. Voice is synthesized from a model its author marks public domain; the music is original synthesis. Visual frames, media metadata and decode were inspected; subjective audio review remains for the owner.
- Repository is public, default branch `work`. Tracked-file and historical added-line scans for common credential patterns found no matches; this is not a comprehensive secret or personal-information audit. Setup instructions were updated.

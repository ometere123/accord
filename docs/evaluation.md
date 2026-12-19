# Accord verification record

Date: 2026-12-19. Release revision: `62d1b29f727632be5fa7ed474165ac4d39f442b5`. All fixtures and browser evidence are synthetic. The repeatable local gate is `scripts/check.sh` (CI uses the same command).

## Claim-to-evidence

| Claim | Evidence | Limit |
|---|---|---|
| Original invoice has a supported NGN 380,000 difference: NGN 200,000 discount plus NGN 180,000 delivery, with a separate warranty issue | Domain tests, 15-case browser matrix, `evidence/gemini-browser-two-monetary.json` | Synthetic case; message speaker roles are user-provided, not authenticated |
| Accepted delivery amendment removes the delivery discrepancy; a supplier-only proposal remains unresolved | Domain/browser tests, `evidence/gemini-browser-accepted-clean.json`, `evidence/gemini-browser-unaccepted-final.json`; live production unaccepted action screenshot | One-item purchase scope |
| Corrected and matching invoices are clean; stale edits invalidate review drafts | Domain tests, authored matrix and Playwright replay tests | No payment authorization or execution |
| Generated OpenUI actions select validated findings and inspect cited evidence | Two distinct live production compositions and action checks; see `evidence/production-live-openui-desktop.png`, `evidence/production-live-openui-unaccepted.png` | AI proposes layout only; deterministic local code validates actions and computes amounts |
| Monid extraction feeds the comparison workflow | `evidence/monid-run-summary.json`, `evidence/monid-sample-invoice.md`, `evidence/monid-live.png` | Two public synthetic PDFs; OCR off; reviewers must confirm extracted text; Monid is off in production |
| Public live Demo uses Redis-backed reservation and deduplicated replay | Five production attempts counted conservatively; two completed distinct cases; same signed visitor replay had `x-accord-cache: hit`; `evidence/production-live-openui-mobile.png` | Production cap saturation, unique-request concurrency stress and failure injection were not tested |

The current final local gate passed 38 Vitest tests, 16 Playwright/Chromium tests, TypeScript, ESLint and production build. It covers the authored 15-case matrix (original, accepted/unaccepted amendments, corrected invoice, ambiguity, amount/currency errors, stale drafts, and clean controls), navigation, 390px layout, local image/PDF OCR and generated-action replay. Tests use mocked provider routes and consume no Gemini or Monid budget. This is engineering evidence, not a customer trial.

## Independent synthetic baseline

PO-901 (`fixtures/independent-po-901.json`) was authored separately from implementation, with expected results in `tests/independent-oracle.json`: ten desks at NGN 30,000 (NGN 300,000), explicitly accepted NGN 15,000 discount, NGN 30,000 agreed delivery. The invoice omits the discount and charges NGN 48,000 delivery. Oracle and deterministic engine both yield NGN 285,000 accepted basis, NGN 318,000 invoice total and NGN 33,000 supported difference (NGN 15,000 + NGN 18,000). An invoice-only read sees NGN 318,000 but cannot infer accepted terms, cited acceptance or the supported delta. This demonstrates fixture behavior only; it is not measured savings or customer validation.

## Multilingual evidence and audio

Seven independently authored, narrow written French, Nigerian Pidgin and mixed-language cases matched their deterministic expected decisions, arithmetic and original source citations. This does not establish broad translation or agreement-understanding accuracy. Local Whisper failed materially on English, French and Pidgin synthetic speech. Three synthetic Gemini Transcribe requests returned HTTP 200; raw word error rates were 33.3%, 48.6% and 31.0%. Key monetary terms were recovered in the bounded fixtures, but French buyer attribution was omitted. No end-to-end ambiguity, false-positive or discrepancy score was established. Automated speech transcription is not shipped; local recording/playback and editable manual transcript are the fallback. Google Free Tier terms prohibit sensitive/confidential/personal content, so private supplier recordings are not sent.

## Provider budgets and production state

- Development Gemini: **17/20 attempts**, three remain. This includes three successful synthetic audio requests and one direct-fetch failure with no HTTP response, counted conservatively. Nine earlier calls have known usage totaling 14,518 tokens (13,811 prompt, 707 completion); subsequent token usage was not retained, so this is not total usage. Owner confirmed Free Tier and billing disabled.
- Production Gemini: **5 attempts** against caps of 3 per signed visitor/day, 20 global/day, 50 cumulative; counts conservatively include two earlier incomplete browser runs. Two distinct synthetic cases completed and exposed validated actions; a same-visitor replay was a cache hit. Per-visitor use did not exceed 2/day. Production token totals were not retained. No real private evidence was sent and no paid usage or purchase occurred.
- Monid: two completed OCR-off synthetic PDF runs at **$0.002 each**, historical total **$0.004/$0.05**. Resumed-work spend was $0.
- Production flags keep private-review and Monid routes disabled. Only a fixed-input synthetic Demo route is on. Credentials are server-side and were not printed.

## Bounded independent assessment

This is a desk review against the original product/build criteria, not a third-party user study or security audit.

| Dimension | Finding | Remaining uncertainty |
|---|---|---|
| Practical value | Specific invoice-vs-agreement workflow with cited discrepancies and correction draft | No purchasing-operator study, timed task or adoption evidence |
| Sponsor fit | Live Gemini-generated OpenUI compositions and actions; real Monid extraction feeds comparison | Production Monid is off; OpenUI only processes fictional fixed cases |
| Correctness | Deterministic totals, source-bound actions, amendment holds, stale-draft invalidation, false-claim rejection pass authored cases | Matrix is author-created; no authenticated speaker/source provenance |
| Reliability/privacy | Live Redis reservation and cache replay observed; private files remain local and excluded from Gemini Demo | Production cap saturation, concurrency/failure injection and external security audit remain incomplete |
| Accessibility/usability | Responsive browser tests and 390px screenshot; two-task intake and natural language | No participant usability test; demo selector wraps vertically on mobile |
| Language | Narrow written phrase tests pass; speech evaluation reports unfavorable WER | Do not claim reliable audio transcription or broad language support |

No verified customer impact, savings, external security certification or hackathon result is claimed. The official event submission source, current deadline/time zone, eligibility and required submission fields remain unverified; see `docs/submission-checklist.md`.

# Accord verification record

The synthetic source texts are in `fixtures/`. `tests/oracle.json` contains the hand-derived outcomes and is never sent to the model. The test gate is `scripts/check.sh` (the same command used in CI). All evidence files contain only synthetic data and safe provider metadata.

| Claim | Actual evidence | Limit |
|---|---|---|
| Original invoice has NGN 380,000 supported difference: NGN 200,000 discount plus NGN 180,000 delivery, with separate warranty issue | `tests/domain.test.ts`; 15-case browser matrix; live `evidence/gemini-browser-two-monetary.json` | Claimed message roles are user-provided, not authenticated |
| Accepted delivery amendment leaves NGN 200,000 supported difference; supplier-only amendment holds delivery unresolved | Domain and browser checks; live `evidence/gemini-browser-accepted-clean.json` and `evidence/gemini-browser-unaccepted-final.json` | Single purchase and one item |
| Corrected and matching amended invoices are clean | Domain checks, browser matrix, live clean control in `evidence/gemini-browser-accepted-clean.json` | No payment authorization |
| Generated OpenUI controls actually select supported issues, inspect an unresolved item and create a draft | Live Gemini outputs and browser artifacts in `evidence/gemini-browser-two-monetary.json`, `evidence/gemini-browser-unaccepted-final.json` | OpenUI Lang is model-generated; amounts and action IDs are locally validated |
| Monid extracts the synthetic PDF and its text feeds the comparison | `evidence/monid-run-summary.json`, `evidence/monid-sample-invoice.md`, `evidence/monid-live.png` | PDF remains the source of truth; extraction requires reviewer inspection |
| Stale results and false generated claims stay out of the current review | `tests/browser/core.spec.ts` | Replay tests, not live provider results |

The author-created UI matrix exercises 15 cases, including four clean or legitimate controls. It uses a mocked unavailable UI provider to verify deterministic comparison and evidence states without spending inference calls. It is not a human trial or a measurement of independent customer demand. The live browser path separately covered original, accepted, supplier-only and corrected cases with two distinct model-composed layouts and working actions.

## Resource record

- Gemini direct model: `gemini-3.5-flash-lite`. The official Google pricing page lists input and output tokens as free on its Free tier. The owner confirmed that the API key is Free Tier and billing is disabled. The synthetic audio requests used that free tier; private supplier evidence remains disabled because Google Unpaid Services terms prohibit confidential or personal information.
- Gemini development attempts: **17/20** cumulative. The baseline was 13 attempts (including the one minimal probe and four unintended browser-test requests before they were changed to mocks). Resumed work made three successful synthetic-audio requests and one client-network failure that is conservatively counted. No automatic retries. Three attempts remain. Nine earlier requests have captured usage totaling **14,518 tokens** (13,811 prompt, 707 completion); seven successful requests have no retained token records, so 14,518 is not total usage. New audio-call token usage is unknown. The three synthetic audio requests were Free Tier, $0 billed; no live private evidence was sent.
- Monid: `context.dev /parse` with OCR off was inspected live before use. Two completed runs reported **$0.002 each**, **$0.004 total**, below the $0.05 cap. No additional paid credits were purchased.

## Product evaluation and observed results

The independent synthetic purchase is PO-901 (`fixtures/independent-po-901.json`), authored separately from the parser implementation with expected outputs recorded in `tests/independent-oracle.json`. It has ten desks at NGN 30,000 each (NGN 300,000), an explicitly accepted NGN 15,000 discount, and NGN 30,000 delivery. The invoice charges no discount and NGN 48,000 delivery. The expected and observed accepted-agreement basis is NGN 285,000; invoice total NGN 318,000; supported difference NGN 33,000 (discount NGN 15,000 plus delivery NGN 18,000). An invoice-only baseline can read NGN 318,000 but cannot identify the negotiated price, acceptance evidence, or supported NGN 33,000 difference. This is a deterministic synthetic comparison, not measured savings or customer validation.

The 15-case UI matrix uses manually authored expected statuses and totals and a mocked provider. It covers originals, accepted and unaccepted amendments, corrected invoices, ambiguous/missing evidence, currency/amount errors, draft invalidation, and clean controls. Results are recorded in the test assertions and `tests/independent-oracle.json`. OpenUI recorded layouts are interactive and their actions only target current validated issue IDs. Monetary authority stays in `lib/domain.ts`.

Audio was evaluated with quantized local Whisper and then the documented Gemini Transcribe model on three synthetic recordings (English, French, Nigerian Pidgin). Whisper failed materially. Gemini returned HTTP 200 on all three and recovered the expected price, quantity, discount, free-delivery terms, but raw WER was 31.0–48.6% and French buyer attribution was omitted. No ambiguity/false-positive or end-to-end discrepancy measurement exists. No automated real-audio feature is shipped: private audio could contain confidential/personal content disallowed by Google Free Tier terms. The supported fallback keeps chosen/recorded audio in the browser, asks consent, allows local playback and manual editable transcript entry, and requires source confirmation. See `docs/audio-evaluation.md` and `evidence/audio-whisper-evaluation.json`.

## Bounded reviewer assessment

A checklist review of the workflow and tested controls found the core high-risk decisions fail closed: user confirms extracted text; provider disclosure is separate; deterministic issue IDs constrain generated actions; edits invalidate results and drafts; unresolved terms cannot be selected; audio is not represented as confirmed speech; private-evidence Gemini and Monid routes remain disabled in production; only a fixed synthetic demo can use Gemini under explicit consent and Redis caps. The local screenshot tests confirm no horizontal overflow at 390px and 1440px, and verify PDF/image OCR stays in-browser with no upload requests. These are engineering checks, not an external security audit or user study. Remaining risks include OCR mistakes, user-provided/unverified source identities, supported single-purchase scope, untested physical camera hardware, and manual audio transcription.

## Resource and release record

Cumulative development usage is 17/20 Gemini attempts: three new synthetic audio calls returned HTTP 200; one direct fetch returned no response and is counted conservatively. Three development attempts remain. New-call token usage was not retained; historical known usage is 14,518 tokens across nine calls. Resumed Monid spend is $0; historical total remains $0.004/$0.05. Production synthetic-only demo allowance is separately capped at 3 attempts per signed visitor/day, 20 global/day, and 50 cumulative; production attempt count remains zero until the new release is deployed and verified. CI/browser checks mock provider routes. Private review and Monid routes remain off.

## Independent build-readiness review

This review compares the frozen build specification's acceptance gates against the code and recorded artifacts; it is an independent desk review, not a third-party user study.

| Judging dimension | Assessment | Evidence / remaining gap |
|---|---|---|
| Usefulness | Strong, specific workflow for a single negotiated purchase; distinguishes accepted changes from unresolved claims and produces a cited draft before payment. | Synthetic cases demonstrate the intended value; no purchasing-operator comparison, timed task or adoption evidence. |
| Sponsor fit | Strong and material: two live Gemini-created OpenUI compositions and their actions were browser-exercised; Monid extraction fed the deterministic comparison. | Production live calls are enabled only for fixed fictional demo cases under a 3-per-visitor, 20-per-day and 50-cumulative Redis cap; private supplier evidence and Monid remain off. Cumulative development usage is 17/20 attempts and $0.004/$0.05 Monid. |
| Interface fit | Good: responsive single-purchase workspace, source evidence, editable revisions, status and export flow; 16 browser checks include mobile width, navigation, image/PDF intake and generated action replay. | Human usability/accessibility review is outstanding; implementation remains intentionally limited to one supplier, purchase and currency. |
| Trust and correctness | Strong on authored cases: deterministic amounts, cited lines, revision invalidation, supplier-only hold and false-generated-claim rejection. | The 15-case matrix is authored, not an independent holdout. No payment authority, user identity or verified message provenance. |
| Reliability / safety | Redis-backed atomic reservation is implemented for production synthetic generation; a live request and same-visitor cache replay still need post-deploy verification. | The live demo is limited to fixed public synthetic cases; the private review endpoint remains off. Verify the deployed Redis-backed reservation and replay before claiming live guard verification. |
| Polish / judging readiness | Product and judge path are clear; real sponsor outputs and Monid evidence exist. Public production deployment is READY; Playwright verified Home, Demo actions, and mobile width. | No independent participant study; audio ASR is not shipped. A production API POST probe could not get a TCP response from this environment; production provider credentials and enable flags are absent and handlers fail closed. |

Overall: ready for the public recorded demo with a bounded live synthetic OpenUI option; private-record Gemini processing and Monid remain disabled in production. This report does not claim customer validation or external security certification.

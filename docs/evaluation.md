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

- Gemini direct model: `gemini-3.5-flash-lite`. The official Google pricing page lists input and output tokens as free on its Free tier. The model endpoint and a minimal request succeeded. No paid billing was enabled by this work. The account's actual billing tier was not independently readable through this API key.
- Gemini inference requests: **13** total, including one minimal probe and four unintended routine browser-test requests before those tests were changed to mocks. No SDK retries were enabled. Nine requests have captured token usage totaling **14,518 tokens** (13,811 prompt tokens and 707 completion tokens across those nine calls); four earlier browser requests lack retained token usage because the development log was truncated. Do not treat 14,518 as total account usage.
- Monid: `context.dev /parse` with OCR off was inspected live before use. Two completed runs reported **$0.002 each**, **$0.004 total**, below the $0.05 cap. No additional paid credits were purchased.

## Product evaluation and observed results

The independent synthetic purchase is PO-901 (`fixtures/independent-po-901.json`), authored separately from the parser implementation with expected outputs recorded in `tests/independent-oracle.json`. It has ten desks at NGN 30,000 each (NGN 300,000), an explicitly accepted NGN 15,000 discount, and NGN 30,000 delivery. The invoice charges no discount and NGN 48,000 delivery. The expected and observed accepted-agreement basis is NGN 285,000; invoice total NGN 318,000; supported difference NGN 33,000 (discount NGN 15,000 plus delivery NGN 18,000). An invoice-only baseline can read NGN 318,000 but cannot identify the negotiated price, acceptance evidence, or supported NGN 33,000 difference. This is a deterministic synthetic comparison, not measured savings or customer validation.

The 15-case UI matrix uses manually authored expected statuses and totals and a mocked provider. It covers originals, accepted and unaccepted amendments, corrected invoices, ambiguous/missing evidence, currency/amount errors, draft invalidation, and clean controls. Results are recorded in the test assertions and `tests/independent-oracle.json`. OpenUI recorded layouts are interactive and their actions only target current validated issue IDs. Monetary authority stays in `lib/domain.ts`.

Audio was evaluated separately on three locally generated synthetic speech recordings (English, French, Nigerian Pidgin) using quantized multilingual Whisper in Chromium. The observed transcripts failed to preserve essential agreement terms; therefore automatic transcription is not shipped or advertised. The supported fallback keeps chosen/recorded audio in the browser, asks consent, allows local playback and manual editable transcript entry, and requires source confirmation. See `docs/audio-evaluation.md` and `evidence/audio-whisper-evaluation.json`.

## Bounded reviewer assessment

A checklist review of the workflow and tested controls found the core high-risk decisions fail closed: user confirms extracted text; provider disclosure is separate; deterministic issue IDs constrain generated actions; edits invalidate results and drafts; unresolved terms cannot be selected; audio is not represented as confirmed speech; provider routes remain disabled in production. The local screenshot tests confirm no horizontal overflow at 390px and 1440px, and verify PDF/image OCR stays in-browser with no upload requests. These are engineering checks, not an external security audit or user study. Remaining risks include OCR mistakes, user-provided/unverified source identities, supported single-purchase scope, untested physical camera hardware, and manual audio transcription.

## Resource and release record

Cumulative live spend remains 13 Gemini requests of 20 and $0.004 Monid of $0.05. Nine Gemini requests have retained usage logs totaling 14,518 tokens (13,811 prompt; 707 completion); four calls lack token logs, so that is not a total. The audio model trial used 0 Gemini and $0 Monid. All current CI/browser checks mock provider routes. Public Demo uses recorded generations and synthetic evidence; provider paths must be off for production.

## Independent build-readiness review

This review compares the frozen build specification's acceptance gates against the code and recorded artifacts; it is an independent desk review, not a third-party user study.

| Judging dimension | Assessment | Evidence / remaining gap |
|---|---|---|
| Usefulness | Strong, specific workflow for a single negotiated purchase; distinguishes accepted changes from unresolved claims and produces a cited draft before payment. | Synthetic cases demonstrate the intended value; no purchasing-operator comparison, timed task or adoption evidence. |
| Sponsor fit | Strong and material: two live Gemini-created OpenUI compositions and their actions were browser-exercised; Monid extraction fed the deterministic comparison. | Production provider calls remain disabled; Redis guard was separately validated in the protected preview. Cumulative usage is 13/20 Gemini requests and $0.004/$0.05 Monid. |
| Interface fit | Good: responsive single-purchase workspace, source evidence, editable revisions, status and export flow; 16 browser checks include mobile width, navigation, image/PDF intake and generated action replay. | Human usability/accessibility review is outstanding; implementation remains intentionally limited to one supplier, purchase and currency. |
| Trust and correctness | Strong on authored cases: deterministic amounts, cited lines, revision invalidation, supplier-only hold and false-generated-claim rejection. | The 15-case matrix is authored, not an independent holdout. No payment authority, user identity or verified message provenance. |
| Reliability / safety | Shared Redis Lua rate and idempotency reservation was validated on the protected preview; review route defaults off in public production. | Provider routes remain disabled in production; do not infer live spending guard enforcement on public endpoints. |
| Polish / judging readiness | Product and judge path are clear; real sponsor outputs and Monid evidence exist. Public production deployment is READY; Playwright verified Home, Demo actions, and mobile width. | No independent participant study; audio ASR is not shipped. A production API POST probe could not get a TCP response from this environment; production provider credentials and enable flags are absent and handlers fail closed. |

Overall: ready for the public no-spend recorded demo; live inference and Monid remain disabled in production. This report does not claim customer validation or external security certification.

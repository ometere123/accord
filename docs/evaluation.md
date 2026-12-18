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

## Remaining acceptance and delivery limits

The local gate and sponsor paths have passed on authored synthetic cases. The baseline comparison with human operators and independent holdout cases have not yet been completed. Two isolated mutation controls were killed: supplier-only supersession changed the held result to CHECKED, and removing the late-response revision guard displayed a stale generated control while a newer response was pending. See `evidence/mutations.json`. Do not claim production security or adoption from these tests.

## Independent build-readiness review

This review compares the frozen build specification's acceptance gates against the code and recorded artifacts; it is an independent desk review, not a third-party user study.

| Judging dimension | Assessment | Evidence / remaining gap |
|---|---|---|
| Usefulness | Strong, specific workflow for a single negotiated purchase; distinguishes accepted changes from unresolved claims and produces a cited draft before payment. | Synthetic cases demonstrate the intended value; no purchasing-operator comparison, timed task or adoption evidence. |
| Sponsor fit | Strong and material: two live Gemini-created OpenUI compositions and their actions were browser-exercised; Monid extraction fed the deterministic comparison. | Production provider calls must remain disabled until durable Redis is configured; 13/20 Gemini requests and $0.004/$0.05 Monid recorded. |
| Interface fit | Good: responsive single-purchase workspace, source evidence, editable revisions, status and export flow; 8 browser checks include mobile width and real generated action replay. | Human usability/accessibility review is outstanding; implementation remains intentionally limited to one supplier, purchase and currency. |
| Trust and correctness | Strong on authored cases: deterministic amounts, cited lines, revision invalidation, supplier-only hold and false-generated-claim rejection. | The 15-case matrix is authored, not an independent holdout. No payment authority, user identity or verified message provenance. |
| Reliability / safety | Shared Redis Lua rate and idempotency reservation is implemented with cache and fail-closed production behavior; review route defaults off. | No Redis endpoint/token is configured in this environment or preview. Until provisioned and exercised, deployment cannot claim durable live-call enforcement. |
| Polish / judging readiness | Product and judge path are clear; real sponsor outputs and Monid evidence exist. | No deployed URL/browser result, recorded one-minute demo or independent participant results yet. |

Overall: ready for a protected application preview; not ready for unrestricted live inference, production claims or submission. The principal deployment gate is provisioning a confirmed free durable Redis store and verifying its environment binding before enabling any live server route.

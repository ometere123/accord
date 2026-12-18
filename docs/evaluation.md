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

The local gate and sponsor paths have passed on authored synthetic cases. The baseline comparison with human operators and independent holdout cases have not yet been completed. Two isolated mutation controls were killed: supplier-only supersession changed the held result to CHECKED, and removing the late-response revision guard displayed a stale generated control while a newer response was pending. See `evidence/mutations.json`. A protected Vercel preview, one-minute video, social post and final hackathon submission are not done. Do not claim production security or adoption from these tests.

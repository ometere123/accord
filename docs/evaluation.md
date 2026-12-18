# Verification record

The frozen synthetic source texts are in `fixtures/`; the hand-derived oracle is in `tests/oracle.json` and is never passed to the provider. The current domain tests cover 25 authored controls. They do not establish 90% end-to-end task success or independent customer demand.

| Claim | Evidence | Boundary |
|---|---|---|
| Original supported difference NGN 380,000 and separate warranty issue | `tests/domain.test.ts`, browser smoke | Synthetic fixture, parser-specific |
| Accepted amendment yields NGN 200,000 | Same | Claimed roles, not authenticated |
| Supplier-only amendment held | Same | Draft blocked for unresolved review |
| Corrected and amended invoices clean | Same | Fixture controls |
| Revision invalidates old draft | `tests/browser/core.spec.ts` | Browser tab memory only |
| OpenUI gateway connected | Live GET `/v1/models` and POST `/v1/chat/completions` | Free Gemini requests returned provider 500; earlier free models returned 429. No live generated UI verified |
| Monid converter found and priced | Live `/v1/discover`, `/v1/inspect` | No extraction run |

`script/check.sh` is the local and CI gate (actual path: `scripts/check.sh`). The current build is **PARTIAL** because real OpenUI streaming, a working OpenUI action, and the full acceptance matrix remain unverified. No deployment has been prepared with authorized remote credentials.

Latest local gate: `scripts/check.sh` passed with 25 domain controls, 6 Playwright checks (including 390px mobile width), typecheck, lint, and production build. See `evidence/check.log`. Duplicate or missing cited IDs now hold the review. Live sponsor acceptance remains blocked.

The latest free Gemini 3.6 Flash retry still returned HTTP 500. Arithmetic guards now reject negative monetary text, discount percentages above 100, and unsafe line multiplication.

The two new browser checks simulate OpenUI responses in the test runner: one verifies a late response cannot replace the current revision, and one verifies an OpenUI action reaches the supported-issue selection. These are replay checks, not evidence of live provider success. Original and amended buyer acceptances must now cite the same purchase in their acceptance line.

A different custom desk purchase with new source IDs now passes both domain and browser checks. Its buyer confirmation and supplier proposal must support the same item, price, discount, delivery, and warranty. The parser still supports only one item and a narrow English text pattern.

A replay browser test now feeds a false generated clean-match and unknown issue ID into an unresolved review. The trusted renderer hides both. This remains simulated provider output.

# Product evolution acceptance checks (frozen before implementation)

Checkpoint: `fa96d54`. Keep every existing `scripts/check.sh` gate, including the 25 domain and 8 Playwright checks. New features must pass these additional assertions:

## Routes and design

- `/` presents the Accord promise and a clear path to a synthetic purchase.
- Global navigation exposes Home, Review Intake, Review Results, Resolution, and Demo. Each route can be opened directly and has an accessible current-page state; mobile navigation works by keyboard and touch.
- All routes use the measured Clearing design reference (checked-out commit `8ff1677`): Geist sans/mono; ink `#142039`, indigo `#283c78`, ivory `#f7f5f0`, bronze `#b88a50`; gradient hero; restrained capsule nav; bordered cards and focus-visible controls. Accord retains its own wording, logo identity, components, and safety notices.
- Desktop (1440×1000) and mobile (390×844) screenshots are captured with installed Chromium. Neither viewport has horizontal overflow; intake controls remain usable.

## Intake, privacy and confirmation

- Exported/pasted conversation text and an optional quote can be edited before review.
- A text PDF is parsed locally in the browser; its filename/page line references remain visible and source text never goes to Monid or a public URL. The reviewer sees and confirms extracted text before comparison.
- A synthetic public sample PDF may use the existing Monid route only after live schema/price inspection and an explicit, visible maximum-cost confirmation. Display actual provider cost after the call. Private file inputs must never call the public Monid sample route.
- Screenshot and invoice-photo OCR run locally with self-hosted Tesseract.js assets. OCR text is editable, source-tagged, and must be confirmed by the user. Camera capture is offered through the browser's `capture="environment"` file input; Playwright verified synthetic file selection, not a physical camera device. No image bytes are sent to Monid or an OCR endpoint.
- Missing, ambiguous, mismatched, or unconfirmed material input stays in `REVIEW_REQUIRED`; it cannot produce a supported correction draft.

## Comparison and resolution

- Preserve the existing frozen controls: original invoice (NGN 380,000 difference), accepted amendment (NGN 200,000), unaccepted supplier-only amendment (held), corrected invoice (clean), matching amended invoice (clean), mismatch/currency/error cases, draft invalidation, generated false-match rejection, valid OpenUI action, and Monid sample comparison.
- An independently authored PO-901 case returns agreed NGN 285,000, invoice NGN 318,000, and supported difference NGN 33,000 with discount and delivery source citations. A simple invoice-only baseline reports the invoice amount but cannot establish the agreement or a supported delta.
- Review Results shows deterministic arithmetic, cited evidence and unresolved terms. OpenUI actions inspect sources/select only current supported IDs; generated words/totals never alter authority.
- Resolution creates and downloads a current-revision correction message and receipt. Editing or revising evidence invalidates the old draft across navigation and reload within the tab.
- Demo works without provider calls, labels its synthetic evidence and recorded live generations, renders real recorded OpenUI compositions with the existing Renderer, and exposes working inspect/select actions.

## Spending, release, and evidence

- Provider retry count remains zero. Gemini cumulative cap remains 20 total / 7 remaining; Monid cumulative cap remains $0.05 total / at most $0.046 remaining. No new live call unless a need is demonstrated and its cost fits the remaining budget.
- Gemini and Monid public routes remain fail-closed; no unrestricted paid route or secret is exposed to a browser. Production variables are encrypted server-side; Monid is disabled unless the existing durable cost reservation is enforced.
- CI and `scripts/check.sh` pass. Playwright tests use mocks except the existing documented local OpenUI/Monid evidence. Production URL and public no-spend demo are checked after deploy; rollback steps are documented.
- Evaluation records the independent PO-901 outcome, invoice-only baseline result, actual test evidence and limitations. No customer validation, savings, or adoption claim is inferred.

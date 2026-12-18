# Accord

Accord is a synthetic, pre-payment invoice review prototype. It checks one purchase's invoice against terms accepted in a quote and messages, then drafts a correction with source citations. It does not authorize payment or verify identities.

## For judges, start here

1. Run `npm ci` and `npm run dev` with Node 24. Set `GEMINI_API_KEY` server-side for direct free-tier Gemini generation when available, or `THESYS_API_KEY` for the preserved Gateway path. In this Cloud environment, use `NODE_USE_ENV_PROXY=1 npm run dev` to reach the gateway through the configured proxy.
2. Open `http://localhost:3000`. Select **Load original sample**, then **Review this revision**. The expected synthetic difference is NGN 380,000: NGN 200,000 discount and NGN 180,000 delivery, plus a warranty issue.
3. Inspect source lines, select issues, create and download the correction and JSON receipt. Choose **Accepted amendment** and review again. The supported difference becomes NGN 200,000. **Unaccepted amendment** holds the delivery claim unresolved. **Corrected invoice** and **Matching amended invoice** are clean.
4. The OpenUI panel streams a model-composed workspace using `@openuidev/react-lang` and the configured provider. The managed Gateway models previously returned provider errors. Direct `gemini-3.5-flash-lite` now produces streamed OpenUI Lang; live generated selections, draft actions, clarification and distinct review layouts were verified in the browser. The calculated evidence view remains usable and is not labeled as generated.

A server-side provider key is required for the live panel. Never place it in a public environment variable. Custom text is held only in the browser tab and is sent to OpenUI on review. Reload clears it. Documents are user-supplied; role labels are not authenticated.

Run `scripts/check.sh` for typecheck, lint, domain controls, browser checks and production build. Live provider probes are separate from this offline gate.

## Architecture and limits

`lib/domain.ts` computes exact integer NGN amounts for supported one-item NGN purchases. Quote and buyer acceptance establish terms; supplier-only amendments do not. New edits synchronously invalidate the review and draft. The generated OpenUI controls carry issue IDs and actions; the app resolves IDs against the current review before changing selection. The downloaded receipt contains the revision, selected issues, calculated subtotal, and SHA-256 hashes of the source text. Hashes show integrity, not truth. This is a bounded prototype with English text patterns, one item per purchase, and no tax/FX interpretation. It has no authentication or durable multi-user storage.

Monid discovery found `context.dev /parse` for public HTTPS files up to 25 MB. Its inspected price is $0.002 base, with extra OCR charges; OCR was not run. Two live OCR-off synthetic extraction runs cost $0.004 total; the in-app run fed the comparison. The bonus submission remains owner-controlled.

No remote deployment or recorded judge video has been completed.

Preview readiness and cost controls are documented in `docs/deployment.md`. A local build is not a deployed preview.

The sample PDF can be extracted through Monid using the explicit button. The provider returned the real synthetic invoice Markdown with OCR off in two live runs totaling $0.004. The button records the Monid run ID and cost and replaces the invoice source text; see `docs/submission-checklist.md` for remaining gates.

The resource and acceptance record is in `docs/evaluation.md`. A protected preview, independent customer evaluation and final submission remain outstanding.

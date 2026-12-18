# Protected preview review

## Access

Vercel project: `accord-preview`. The project is protected with Vercel Authentication for every deployment type. Add the exact preview deployment URL here once a build is ready. The preview is a review build only; it is not a production release.

## Demo path

1. Open Accord and load the labelled synthetic purchase.
2. Inspect the original quote, messages and invoice. Confirm the deterministic NGN 380,000 difference and cited evidence.
3. Load the accepted delivery amendment; the supported difference should become NGN 200,000 and the old draft should clear.
4. Load the supplier-only amendment; Accord should hold the delivery issue unresolved and block a correction draft.
5. Load the corrected invoice; the comparison should be clean.
6. At a narrow viewport, confirm the workspace remains usable.
7. Review existing live OpenUI and Monid evidence in `evidence/`; do not trigger another live inference during this preview walk-through.

## Scope and safety

Gemini generation, Monid extraction and Gateway calls remain disabled in the preview until required encrypted secrets and the durable Upstash Redis endpoint are configured. This prevents the deployed app from making unmetered external requests. Existing live integration evidence was collected locally on synthetic data: 13 Gemini requests and $0.004 Monid cumulative. No new live calls are included in this preview review.

Screenshots from the already verified local live sessions: `evidence/gemini-browser-two-monetary.png`, `evidence/gemini-browser-unaccepted-final.png`, `evidence/gemini-browser-clean.png`, and `evidence/monid-live.png`. These show local runs, not the deployed preview.

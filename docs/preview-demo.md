# Protected preview review

## Access

Vercel project: `accord-preview`. The project is protected with Vercel Authentication for every deployment type.

Protected staging URL: https://accord-preview-fzzqizcib-delealufejoel-4184s-projects.vercel.app/

Deployment: `dpl_9KY1jVTTWsjZb9yCpe4wneUtvX1M`, state `READY`, target `staging`, built from local commit `b94611a`. A no-credentials HTTP check returned a redirect to Vercel SSO; an authenticated Vercel fetch returned HTTP 200 with the Accord title, headline and synthetic sample workspace. The browser-control runtime was unavailable in this session, so there is no deployed visual screenshot or claim of interactive browser verification. The screenshots below are from prior verified local live sessions.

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

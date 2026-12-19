# Production deployment and rollback

## Release shape

Accord's public production deployment serves recorded synthetic examples without provider calls by default. An optional live Gemini route is limited to fixed fictional Demo cases after explicit consent; it cannot accept user text or files. Google Free Tier is documented at $0 but may use inputs/outputs to improve services and human reviewers may inspect them. Confidential/personal supplier evidence is prohibited by Google's Unpaid Services terms and the private-review route remains off. Monid is disabled in production. Never add provider credentials under `NEXT_PUBLIC_*`.

The connected Vercel project is `accord-preview` (`prj_hGDXkGO1GvZsQjp1TkMfveHPv1wK`). Before the synthetic live-demo release, the Gemini key and Upstash REST URL/token were safely extended to Production without reading their values. The public Production flags are `ACCORD_DEMO_GENERATION_ENABLED=true`, `ACCORD_LIVE_ENABLED=false`, `ACCORD_GEMINI_PRIVATE_DATA_ALLOWED=false`, `ACCORD_MONID_ENABLED=false`, `ACCORD_UI_PROVIDER=gemini`, and 3 visitor/day, 20 global/day, 50 cumulative provider attempts. Only the fixed synthetic demo route may call Gemini. Preview remains protected by SSO; production is public. Deploy only the `work` revision after `scripts/check.sh` passes. Explicitly set deployment target to production.

## Verification

Run `scripts/check.sh`: typecheck, ESLint, Vitest, Playwright with local Chromium, and Next production build. Browser tests cover the authored matrix, accepted/unaccepted changes, corrected and matching invoices, stale draft invalidation, navigation, mobile no-overflow, locally processed screenshot/photo/PDF, manual audio fallback, and replayed OpenUI actions. Routine release checks use mocked provider paths. Run public production checks on `/` and `/demo`; any live check must use the fixed fictional cases, explicit consent and the published Redis caps. Verify cache replay does not create a second provider reservation. Desktop and 390px mobile screenshots are in `evidence/`.

## Deployed release

- Public production URL: https://accord-preview.vercel.app
- Deployment: `dpl_ACYGBf2DrrNen4DNpttSxpd8u3oW`, commit `22e92ad79f4f3d40c3b8ceb9b1ccbf0341ae5373`, target `production`, state `READY`.
- Protected preview remains SSO-protected; project protection now scopes SSO to Preview.
- Production browser verification: Home HTTP 200, public Demo rendered and its validated discount action worked with zero API requests, mobile intake at 390px had no horizontal overflow. See `evidence/production-desktop.png`, `evidence/production-demo.png`, and `evidence/production-mobile.png`.
- Vercel environment inventory was read with decryption disabled. Gemini and Upstash secrets are server-side in Preview and Production. Gateway and Monid credentials remain Preview-only; `ACCORD_LIVE_ENABLED`, `ACCORD_GEMINI_PRIVATE_DATA_ALLOWED`, and `ACCORD_MONID_ENABLED` are false in Production. Only the fixed synthetic route is enabled. The main private review handler remains 503 fail-closed.
- At the time of this verification, the previous production app had no provider secrets or flags. A direct POST probe failed before HTTP response with `ECONNREFUSED`; no API status is claimed. The new production synthetic live route requires post-deployment browser verification before claiming it works.

The user authorized the production release. Keep SSO protection scoped to Preview. Production Gemini and Redis credentials are needed only for the synthetic live demo and must remain server-side; do not enable the private review or Monid routes. If project-level SSO changes cannot be scoped safely, keep production protected and report that limitation rather than opening a protected preview.

## Rollback

Use Vercel Deployments for `accord-preview`; identify the last known-good production deployment by ID and promote/rollback to it. Do not delete the current or prior deployment. If the public demo is faulty, rollback the production alias to the last verified production deployment and preserve preview protection. Confirm `/` and `/demo` after rollback. Keep paid routes disabled throughout.

## Known limits

Browser OCR and selectable-text PDF extraction are local. OCR quality requires user confirmation. Audio files are recorded or played locally with consent; there is no reliable speech transcription in this release. English/Pidgin/French audio support is not claimed. No physical camera hardware or external user study was completed. Monid live extraction has previously been verified on a public synthetic PDF for $0.004 total, but the route remains disabled in public production. Audio has three synthetic Gemini transcriptions with 31–49% raw WER; private audio transcription is not supported under Free Tier terms.

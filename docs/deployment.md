# Production deployment and rollback

## Release shape

Accord's public production deployment is intentionally no-spend. `ACCORD_LIVE_ENABLED` and `ACCORD_MONID_ENABLED` are false/unset in production; Gemini, Gateway, Monid and Redis secrets are configured only for Preview. `/demo` uses synthetic examples and recorded OpenUI output and makes no provider calls. Review calculation is local. No user files are posted to public URLs. Never add provider credentials under `NEXT_PUBLIC_*`.

The connected Vercel project is `accord-preview` (`prj_hGDXkGO1GvZsQjp1TkMfveHPv1wK`). Existing sensitive variables were listed with decryption disabled and confirmed Preview-only. No production provider secret is required. Preview remains protected by SSO; production is public for the synthetic demo. Deploy only the `work` revision after `scripts/check.sh` passes. Explicitly set deployment target to production.

## Verification

Run `scripts/check.sh`: typecheck, ESLint, Vitest, Playwright with local Chromium, and Next production build. Browser tests cover the authored matrix, accepted/unaccepted changes, corrected and matching invoices, stale draft invalidation, navigation, mobile no-overflow, locally processed screenshot/photo/PDF, manual audio fallback, and replayed OpenUI actions. Do not use live provider paths during release checks. Run public production checks on `/` and `/demo`, and verify provider APIs fail closed without making external calls. Desktop and 390px mobile screenshots are in `evidence/`.

The user authorized the production release. Keep SSO protection scoped to Preview and leave all API credentials in Preview. If project-level SSO changes cannot be scoped safely, keep production protected and report that limitation rather than opening a protected preview.

## Rollback

Use Vercel Deployments for `accord-preview`; identify the last known-good production deployment by ID and promote/rollback to it. Do not delete the current or prior deployment. If the public demo is faulty, rollback the production alias to the last verified production deployment and preserve preview protection. Confirm `/` and `/demo` after rollback. Keep paid routes disabled throughout.

## Known limits

Browser OCR and selectable-text PDF extraction are local. OCR quality requires user confirmation. Audio files are recorded or played locally with consent; there is no reliable speech transcription in this release. English/Pidgin/French audio support is not claimed. No physical camera hardware or external user study was completed. Monid live extraction has previously been verified on synthetic PDFs for $0.004 total but stays disabled in public production.

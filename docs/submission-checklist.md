# Accord submission checklist

- [x] Supplier conversation and invoice intake, local selectable-PDF parsing, local screenshot/photo OCR, source confirmation, evidence-bound deterministic comparison, revision-safe correction drafts and revised-invoice recheck.
- [x] OpenUI Lang renderer and validated interactive recorded generations; direct Gemini route remains disabled in public production.
- [x] Monid schema and complete request pricing inspected before use; synthetic text PDF extracted with OCR off at $0.002/run, $0.004 cumulative; production Monid route disabled.
- [x] 15-case browser matrix with manually specified outcomes; 38 domain tests and 16 Playwright tests pass, plus typecheck, lint and production build via `scripts/check.sh`.
- [x] Independent synthetic PO-901 oracle compared with an invoice-only baseline; measured deterministic outcome documented without savings/customer claims.
- [x] Multilingual Whisper prototype tested on English, French and Nigerian Pidgin synthetic procurement speech; unreliable outputs rejected. Local recording/playback and manual transcript fallback documented.
- [x] Browser screenshots captured for desktop and mobile in `evidence/evolution-desktop.png` and `evidence/evolution-mobile.png`.
- [x] Protected preview and production no-spend configuration reviewed; actual URLs/deployment IDs and browser observations are recorded in `docs/progress.json` after release.
- [ ] Hackathon entry, social posts, and any public announcement. These require the owner's separate authorization.

Submission draft and the three-minute judge walkthrough are ready for owner review. No entry or social post has been published.

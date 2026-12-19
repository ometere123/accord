# Accord submission checklist

- [x] Supplier conversation and invoice intake, local selectable-PDF parsing, local screenshot/photo OCR, source confirmation, deterministic comparison, revision-safe correction drafts and revised-invoice recheck.
- [x] OpenUI Lang renderer with interactive recorded layouts and production live generation for fixed synthetic cases only; two distinct live layouts and validated actions verified. Private-evidence Gemini remains off.
- [x] Monid request schema and complete pricing inspected before use; two synthetic text-PDF extractions with OCR off cost $0.002 each ($0.004 cumulative); production Monid remains off.
- [x] 15-case browser matrix; 38 Vitest and 16 Playwright/Chromium tests, typecheck, lint and production build pass through `scripts/check.sh`.
- [x] Independent PO-901 oracle compared with invoice-only baseline; measured synthetic outcome documented without savings or customer claims.
- [x] Multilingual written phrase cases evaluated narrowly. Whisper and Gemini synthetic speech experiments were unreliable for general agreement transcription; no automated audio transcription is shipped.
- [x] Desktop/mobile screenshots and deployed production screenshots are in `evidence/`.
- [x] Production live Demo verified on Vercel under Redis-backed caps; same-visitor cache replay observed. Stress testing cap saturation and concurrency remains unverified.
- [ ] Verify official Burn The Chat eligibility, current deadline/time zone, required fields, submission destination and sponsor-track rules from the organizer. Official source has not yet been identified.
- [ ] Final hackathon entry, social posts, public announcement. No entry or post has been submitted or published; owner authorization is required.

The submission draft and three-minute judge walkthrough are ready for owner review.

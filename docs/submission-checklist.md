# Accord submission checklist

- [x] Synthetic quote, messages, original and control invoices in repository.
- [x] Deterministic comparison, cited correction download and revision invalidation checked locally.
- [x] Direct Gemini `gemini-3.5-flash-lite` using a standalone OpenUI system prompt; two distinct live OpenUI compositions and generated actions verified in browser.
- [x] Monid `/parse` schema and pricing inspected; synthetic PDF extracted live with OCR off. Two runs cost $0.004 total; one was exercised through Accord and fed its comparison.
- [x] Author-created 15-case browser matrix with four clean controls; provider mocked for this routine gate.
- [x] Supplier-only and stale-response mutation controls killed in an isolated temporary worktree.
- [ ] Independent human or holdout evaluation.
- [x] Final `scripts/check.sh`: 25 domain tests, 8 browser tests (including 15 UI cases), typecheck, lint and production build; `evidence/check.log`.
- [ ] Protected Vercel preview with server-only credentials and a durable spending gate, then fresh-session URL check.
- [ ] One-minute video, repository link and required social post. Owner controls publication and submission.

No deployment, video, independent customer trial or hackathon submission is claimed.

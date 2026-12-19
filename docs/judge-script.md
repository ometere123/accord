# Three-minute judge walkthrough

**0:00–0:20 — The job.** Open Home. Say: “Accord checks the supplier conversation we accepted against the invoice we are about to pay. It does not pay or contact the supplier.” Show the NGN 285,000 / NGN 318,000 synthetic PO-901 example in the hero.

**0:20–0:45 — Intake.** Go to Demo and choose **Original invoice · ₦380,000**, then **Use this example in Review Intake**. Show the two main tasks: conversation first, invoice second. Expand alternatives briefly. State that text PDFs and screenshot/photo OCR run in the browser; recordings can be played locally and transcripts are editable, but audio transcription is not enabled for actual supplier records.

**0:45–1:20 — Deterministic result.** Review and confirm the synthetic text, leave assistant generation off, then choose **Review this invoice**. Open Review Results. Show agreed NGN 3,800,000 and invoiced NGN 4,180,000, with the NGN 380,000 difference split into discount and delivery; point to cited evidence. Amounts come from local rules, not generated text.

**1:20–1:55 — OpenUI matters.** Return to Demo. Click **Original invoice · ₦380,000**, select the generated discount control, and show that it updates Accord's selected issue. Switch to **Supplier-only change · unresolved**, then click **Clarify delivery**. The action opens the current evidence; delivery stays unresolved. These are two recorded live assistant layouts rendered from saved output. The public recorded demo makes no Gemini requests.

**1:55–2:20 — Corrections.** In Demo choose **Accepted change · ₦200,000**, load it into Intake and compare. The accepted delivery amendment reduces the supported difference to NGN 200,000. Choose **Corrected invoice · clear** or **Recheck revised invoice · clear** to show a clean result. The stale draft is cleared when evidence changes.

**2:20–2:40 — Sponsor evidence and privacy.** Expand Demo's public synthetic PDF extraction details. Show the recorded Monid OCR-off result ($0.002) and explain that live extraction is unavailable in the production no-spend demo; private documents are never made public for Monid. The Tesseract worker, PDF.js worker and English model are self-hosted. Audio model testing is documented as a failed quality gate, so no unreliable transcript is shipped.

**2:40–3:00 — Limits and evidence.** Show `docs/evaluation.md`, `docs/multilingual-evaluation.md`, and `docs/audio-evaluation.md`: 38 domain tests, 16 browser tests, the 15-case oracle matrix, historical OCR-off Monid records, and three synthetic Gemini Transcribe results (WER 31.0–48.6%; French speaker attribution omitted). Explain actual supplier audio stays local because Free Tier terms prohibit confidential/personal material. State cumulative development Gemini use: 17/20 attempts; historical Monid spend $0.004/$0.05; no customer or savings claims. Finish at https://accord-preview.vercel.app.

This is a script, not a recorded video. Do not submit the entry or publish a social post without authorization.


## Production live proof

The public live option is limited to two fixed fictional cases. Two distinct Gemini-generated OpenUI layouts and their evidence-bound actions were verified in Chromium; replay of an identical case in the same signed session hit the cache. See `docs/deployment.md` and the `evidence/production-live-openui-*.png` screenshots. The recorded demo remains available without provider calls. Do not use private supplier records in live generation.

# Accord

**Public no-spend demo:** https://accord-preview.vercel.app · The public build uses synthetic evidence and recorded OpenUI layouts; optional live Gemini generation is limited to fixed fictional Demo cases after explicit consent. Private-record and Monid routes remain off.

**Know what was agreed before you pay.** Accord helps a business check a supplier invoice against the terms accepted in a quotation or supplier conversation before payment.

Accord calculates amounts and decides whether a term is supported. An assistant can arrange the review and offer evidence-bound actions, but it cannot change the comparison. Accord does not process payments, contact suppliers, authenticate chat participants, or connect to WhatsApp.

## Try Accord

- **Home:** `/` — the problem and the short workflow.
- **Review Intake:** `/intake` — add supplier conversation and invoice text.
- **Review Results:** `/results` — inspect calculations, evidence and uncertain terms.
- **Resolution:** `/resolution` — prepare a message and evidence receipt; you decide whether to send it.
- **Demo:** `/demo` — synthetic scenarios, two recorded assistant layouts, and the previously verified public Monid sample extraction. Recorded examples make no model calls. Monid sample extraction is disabled in production; historical public synthetic runs used OCR-off at $0.002 each. The live Gemini option, when enabled, accepts only fixed synthetic Demo cases after explicit consent and uses the documented Free Tier.

## Run locally

Requires Node.js 24 and npm.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`, choose **Demo**, and load a fictional scenario into Review Intake. You can then change the text/PDF/photo sources, review and confirm the extracted text, and compare. Provider generation is a separate, explicit choice in Review Intake. Do not put provider keys in browser-visible or `NEXT_PUBLIC_` variables.

## Add source material

Start with the supplier conversation and invoice. Pasted text is the simplest path. Expand the intake options for exported `.txt` files, WhatsApp screenshots, quotations, later agreement changes, PDFs, invoice photos, or audio. Text PDF parsing and screenshot/photo OCR run in the browser with self-hosted PDF.js and Tesseract assets. Audio can be uploaded or recorded locally and played in the tab, but Accord does **not** transcribe audio; type a transcript manually and check it against the original. Never rely on an unverified automated transcript for amounts or acceptance. French and Nigerian Pidgin written evidence is normalized only for a small, tested phrase set; unsupported wording stays unresolved. See [multilingual written-evidence results](docs/multilingual-evaluation.md) and [audio evaluation](docs/audio-evaluation.md).

Imported text remains editable. Confirm it before comparison. Accord requires explicit opt-in before sending source text to a configured OpenUI provider. Images, PDFs, audio and text files are never sent to Monid. The Monid action accepts only the public synthetic sample PDF and requires an explicit maximum-cost confirmation.

## Engineering checks

```bash
scripts/check.sh
```

The gate runs TypeScript, ESLint, deterministic-domain tests, Playwright browser scenarios (including local OCR, navigation, mobile width, local audio recording/playback and recorded-demo actions), then a production build. Provider calls are mocked in routine browser tests. Synthetic OCR fixtures are in `fixtures/`; the independently authored PO-901 oracle is `tests/independent-oracle.json`.

## Safety and limits

- One NGN purchase and one line item at a time; no tax or FX calculation.
- The rules-based comparison holds missing, mismatched, ambiguous or supplier-only terms unresolved.
- Quotation is optional when the conversation has a supplier proposal and buyer acceptance.
- Speaker labels are user-provided and are not authenticated.
- Text PDF extraction, Tesseract OCR and playback stay in browser memory. Files are not uploaded by import. Human confirmation is required after extraction.
- Audio recording is consent-gated and local. Reliable automated English, Nigerian Pidgin and French transcription is not available yet; users must transcribe manually.
- Private-evidence Gemini review and Monid routes stay disabled in the public production build. A separate optional synthetic-only Gemini Demo can be enabled after the owner verifies account terms, adds durable Redis limits and explicitly approves each request. Google Free Tier may use inputs and outputs to improve services and human reviewers may inspect them, so never send private supplier records through that tier.
- Cumulative development use is 17/20 Gemini attempts: three new synthetic audio requests returned transcripts; one direct-network attempt returned no response and is conservatively counted. Three development attempts remain. The documented Free Tier price is $0; historical Monid spend is $0.004/$0.05 with no spend in resumed work. Local Whisper evaluation used three on-device inferences. No credits or services were purchased.

See [architecture](docs/architecture.md), [verification and evaluation](docs/evaluation.md), [multilingual evaluation](docs/multilingual-evaluation.md), [release notes](docs/deployment.md), [three-minute judge walkthrough](docs/judge-script.md), [audio evaluation](docs/audio-evaluation.md), and [submission materials](docs/submission-draft.md). No hackathon entry has been submitted.

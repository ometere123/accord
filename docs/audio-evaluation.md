# Audio intake evaluation

## Decision

Accord does not auto-transcribe audio for this release. The tested browser Whisper model failed manually authored synthetic procurement conversations badly enough to make transcript-driven agreement review unsafe. A dedicated Gemini Transcribe evaluation was later performed with three synthetic recordings; results and limitations follow below. No real supplier audio was sent. The intake therefore lets a user upload or record audio locally, play it in the same tab, and type a transcript into the existing conversation field. Accord never guesses speakers. A human must confirm the conversation and invoice before comparison.

The UI says this plainly and asks for consent before upload preview or microphone capture. It does not capture another app's phone or WhatsApp calls. Microphone recordings can be stopped or discarded. Audio stays in the current browser tab and is not sent to Accord, Gemini, Monid, or an OCR/transcription service. Speaker/time source notes can be added manually, e.g. `[A1] [00:01:24] Supplier: delivery is free.`

## Bounded local model trial

A quantized multilingual model was tested in Chromium through Transformers.js 4.3.2 and ONNX Runtime Web: `onnx-community/whisper-tiny`, repository revision `ff4177021cc41f7db950912b73ea4fdf7d01d8e7`, `q8` weights (about 41 MB for encoder and merged decoder, plus tokenizer/config). Model files and ONNX WebAssembly assets were downloaded from public model/runtime hosts. Only GET requests were observed; no audio bytes were uploaded. No Gemini or Monid request was made during this local Whisper trial. The separate Gemini endpoint attempt is documented below.

Three independent synthetic speech files were authored as supplier conversations and generated locally with eSpeak-NG; their expected scripts are in `fixtures/audio/cases.json`. Actual browser transcripts are preserved in `evidence/audio-whisper-evaluation.json`.

| Language case | Observed outcome | Decision |
|---|---|---|
| English | Missed supplier identity, PO number, quantity, discount, delivery and buyer acceptance; misrendered NGN as pounds | Fail |
| French | Repeated “comment” thousands of characters without recovering the agreement | Fail |
| Nigerian Pidgin | Dropped quantity, price, delivery and acceptance; added wording not spoken | Fail |

This is direct inference evidence, not an inference quality claim from model documentation. The audio integration is deliberately a local playback and manual-transcription fallback. English, Pidgin and French audio transcription must not be advertised as supported until independently authored speech cases pass on the target browsers/devices.

## Limits

- Playwright verified a synthetic Chromium microphone device and local file playback, not a physical microphone or mobile hardware.
- Browser recording codecs vary. Unsupported audio files can still be transcribed manually elsewhere and pasted into Accord.
- Accord does not diarize or authenticate speakers. Users must add only source labels they can substantiate.
- Audio files and object URLs are held in browser memory for the tab only; reload clears the session.

## Dedicated Gemini transcription probe

The official Gemini audio and pricing documentation lists `gemini-transcribe-1` with a Free Tier price of $0; the owner confirmed the API key is Free Tier and billing is disabled. Google Terms say not to submit sensitive, confidential, or personal information to Unpaid Services, so only the independently generated fictional recording was attempted. A single request with retries disabled failed at the client network layer (`TypeError: fetch failed`) before an HTTP status or transcript was received. Conservatively count one attempt; tokens, billing, and server receipt are unknown. No retry occurred. Development inference accounting is updated in `docs/progress.json`. This failed attempt does not change the manual transcription fallback.

# Burn The Chat submission package

Verified against the [organizer's rules](https://www.burnthechat.com/rules/) and [submission page](https://www.burnthechat.com/submissions/) on 19 December 2026. The organizer's Application track asks for a demo video and judges usefulness, interface fit and polish equally. The site states submissions close **20 December 2026, 11:59 PM Pacific**: **21 December, 07:59 UTC / 08:59 Nigeria (WAT)**. Entrants must be 18 or older; teams designate a lead. Existing projects are allowed if OpenUI does real work.

## Fields to enter

- **Your name and email:** owner or team lead supplies these and completes the email verification code.
- **Project title:** Accord
- **One line:** Accord helps business owners check supplier invoices against agreed messages, inspect differences and prepare corrections before payment.
- **Track:** Application
- **Repo:** https://github.com/ometere123/accord (public; branch `work`).
- **Demo video:** YouTube or Loom URL for the approximately one-minute demonstration. The owner must upload the prepared video or supply an existing URL. The site displays “2 min” beside the video field while its rules say “about a minute”; the shorter demonstration fits both.
- **Best Use of Monid:** Do not claim by default. Historical Monid integration extracted a public fictional PDF, but live Monid is disabled in production. The prize requires showing Monid in the demo; the present demo does not show an actual Monid run.
- **Leaderboard selection:** owner chooses.

After saving the build, the organizer requires a **public X or LinkedIn post**, tagging **@openuidev / OpenUI** and linking to the build. Paste its URL into the organizer's checker. The post must actually be public; clicking Share alone does not complete the requirement. Do not post or submit without the owner's authorization. Review status at https://www.burnthechat.com/submissions/ using the owner's verified account; current account-specific status has not been checked.

## Social post draft — not published

Supplier invoices don't always match the terms agreed in messages. I built Accord to compare the evidence, flag differences and prepare a correction before payment. Explore the fictional demo: https://accord-preview.vercel.app @openuidev #BurnTheChat

## 60-second demonstration

A 59.8-second, 1080p captioned recording of the public app uses fictional records, the saved OpenUI response from an earlier live Gemini run, and local calculations. Narration is locally synthesized and music is an original synthesized score. It shows: the problem; saved OpenUI selection; the local review and evidence; a correction draft; a supplier-only change remaining unresolved; and a clean corrected invoice. No live inference is implied in the recording. See `docs/judge-script.md` for a longer walkthrough and production screenshots in `evidence/production-clarity-*.png`. The finished MP4, upload-ready captions, narration, thumbnail and editable source archive are in the Cloud workspace. The owner should review picture and audio and upload the MP4 to YouTube or Loom before an entry can be completed. The agent verified audio stream presence and timing but could not subjectively listen to the mix.

## Claims and boundaries

- **Useful result:** in a fictional original-invoice example Accord calculates ₦380,000 in differences and links findings to source text. This is not a customer saving or a measured real-world outcome.
- **OpenUI:** Gemini generates OpenUI Lang for two fixed fictional cases; a renderer displays interactive controls, and Accord validates actions against the current deterministic review. Two earlier production generations and a same-visitor cache hit were observed. Saved outputs are available without provider calls; other cases use the local comparison. Private customer record generation is disabled.
- **Privacy and control:** uploaded files and local comparison remain in the browser in the public release; no payment or supplier message is sent automatically. Text extraction and decisions require human review. Existing Redis provider caps remain in place.
- **Language and audio:** seven narrow independently authored French, Pidgin and mixed written cases passed; this is not general multilingual accuracy. Audio transcription is not shipped.
- **Monid:** two historical OCR-off extractions of a public synthetic PDF succeeded at $0.002 each. Its endpoint requires a public file URL; using it for private customer invoices would require appropriate authorization, privacy terms, a secure document-access design and a spend decision. Public production keeps Monid off and uses browser-local PDF/OCR instead.
- **Evidence:** 38 unit and 16 browser tests, desktop and 390px browser suites, typecheck, lint and build passed in an isolated environment with provider calls disabled. See `docs/progress.json`, `docs/evaluation.md`, and `docs/deployment.md` for revision and scope.

### Suggested video title

Accord | Know what was agreed before you pay

### Suggested video description

Accord helps business owners compare supplier invoices with the terms agreed in messages. This demonstration uses fictional records. OpenUI controls are rendered from a saved response generated in an earlier live Gemini test; calculations and action validation run in Accord. Private customer records stay local in the public release. Accord prepares a draft but does not contact suppliers or make payments.

Try it: https://accord-preview.vercel.app  
Source: https://github.com/ometere123/accord (branch `work`)

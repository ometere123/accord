# Multilingual written-evidence evaluation

## Scope

This is a small, explicitly bounded parser evaluation, not a general language model or translation benchmark. The expected commercial outcomes were manually written before the tests in `tests/multilingual.test.ts`; assertions check deterministic agreement state, totals, discrepancy values, and citations to the unchanged source lines.

## Results

| Case | Manually expected outcome | Observed | Result |
|---|---|---|---|
| French accepted purchase terms with 5% discount and free delivery | NGN 285,000 agreed; NGN 330,000 invoiced; NGN 45,000 discrepancy; cite original French line | Exact expected totals and issue IDs | Pass |
| Nigerian Pidgin (`na`, `I gree`, `delivery no cost`) | Same supported amount; retain original Pidgin sources | Exact expected total and source references | Pass |
| Nigerian Pidgin negation (`I no gree`) | Do not accept; no supported total | `REVIEW_REQUIRED`; total unresolved | Pass |
| French conditional acceptance (`sous réserve`) | Hold for human review | `REVIEW_REQUIRED`; no supported amount | Pass |
| Explicitly accepted French delivery amendment | Include NGN 30,000 delivery; leave only discount discrepancy | Exact expected calculation and references | Pass |
| Supplier-only French delivery proposal | Do not treat as buyer acceptance | Delivery remains unresolved | Pass |
| Mixed English/Pidgin accepted terms | Same supported amount, preserve source | Exact expected result | Pass |

Seven of seven narrow, authored parser cases matched their expected decision. The two complete synthetic comparisons reported the manually expected NGN 45,000 discrepancy. The rejection, conditional, and unaccepted-proposal cases produced no false accepted amount in these tests. This does **not** establish broad French or Nigerian Pidgin understanding, translation accuracy, real-world speech accuracy, or a population-level false-positive rate.

## How language is handled

A short deterministic phrase normalizer provides tested equivalents for specific commercial phrases; it does not replace or rewrite source evidence. Every displayed citation points to the original wording. Unknown phrasing, conditional acceptance, missing terms, and unsupported currencies remain unresolved. The supported phrase subset is visible in `lib/language-normalizer.ts` and can be extended only with a new manually authored outcome test.

## Audio limitation

Browser Whisper failed all three synthetic procurement recordings; see [`audio-evaluation.md`](audio-evaluation.md) and `evidence/audio-whisper-evaluation.json`. Three synthetic audio clips were successfully evaluated with Google's documented `gemini-transcribe-1` after the owner confirmed Free Tier and disabled billing. They returned HTTP 200 and recovered the main monetary fields, but raw word error rate was 33.3% English, 48.6% French, and 31.0% Nigerian Pidgin; the French buyer attribution was omitted. A failed direct-network attempt was conservatively counted as an additional request. The small three-clip evaluation does not establish reliable field extraction, ambiguity handling, or false-positive behavior. Google Free Tier prohibits confidential or personal data, so real private supplier audio is never sent. Automated transcription remains disabled; users can play audio locally and enter an editable transcript manually. See `docs/audio-evaluation.md` for observed outputs and accounting.

## Reproduce

Run `npm test -- --reporter=dot`. The multilingual suite is offline and makes no provider calls. The Gemini transcription attempt is not part of automated tests and must not be reported as a successful model evaluation.

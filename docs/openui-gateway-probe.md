# OpenUI Gateway probe

The connected API key authenticated `GET /v1/models`. The catalogue listed `google/gemini-3.6-flash-free` and `google/gemini-3.1-pro-free` (as well as paid or other variants). In the requested order, a minimal Chat Completions call to each free identifier returned HTTP 500 `internal_server_error`. A streaming OpenUI Lang probe to each returned HTTP 200 with an SSE error event: `The model provider failed to serve this request.` No usable model output or component action was received. No credits were purchased.

OpenUI's published Gateway pricing page says Free includes 3,000 API calls monthly and limited free inference on select models. The account's actual remaining call balance and billing state were not accessible through the API catalogue. The connected browser failed to initialize, so the Console Limits and Plans & Billing pages could not be checked in an authenticated session. The app's current model remains unchanged because neither tested free Gemini model succeeded.

A single new capped probe should be made after the provider recovers. On success, set the app's model to the exact working identifier and verify two streamed UI compositions and their actions in a browser before claiming sponsor acceptance.

A later single capped retry of `google/gemini-3.6-flash-free` again returned HTTP 500. No model switch was made.

## Promotional free model check

The owner verified Console usage: 85/3000 API calls used, 7% daily free model usage, 0% monthly free model usage. In the requested order, exactly one minimal generation request was sent to each of `google/gemini-3.5-flash-free`, `google/gemini-3.1-flash-lite-free`, `google/gemini-4-neon-free`, `google/gemini-4-hydrogen-free`, and `google/gemini-4-carbon-free`. Every request returned HTTP 500 `internal_server_error`; see `evidence/openui-promo-probes.json`. No model worked, so no further stream/action probe or model change was made. No credits were purchased.

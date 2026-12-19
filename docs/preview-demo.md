# Demo behavior

`/demo` is public and no-spend in production. It offers five clearly fictional procurement scenarios and two previously saved assistant layouts from live Gemini verification. Accord evaluates every current scenario locally; the assistant actions inspect/select only issue IDs accepted by the current deterministic result. It never calls Gemini when the user changes or clicks a recorded scenario.

The public sample PDF and a prior successful Monid OCR-off extraction are shown separately with its actual $0.002 reported cost. Live Monid extraction is hidden in production and available only in local development after the user confirms a $0.002 maximum. It accepts the public sample PDF only; no private files can be passed to that endpoint. Production spending flags remain false.

The Demo links a selected scenario into Review Intake so a judge can continue the regular workflow. Use synthetic data only. Audio is locally uploadable/recordable and playable, but must be transcribed manually.

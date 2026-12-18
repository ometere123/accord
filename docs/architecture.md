# Architecture and action boundary

The browser owns input text, revision, selection, draft, and OpenUI stream identity. Every edit increments the revision, aborts the prior fetch, and removes the old draft. A late response is ignored if its request identity or revision differs. No state survives reload.

The domain engine parses the current text as untrusted, requires a matching purchase and supplier, an explicit buyer confirmation, comparable quantity/unit/currency, and reconciled invoice arithmetic. It computes monetary results in integer major NGN units for supported one-item text input. Supplier-only delivery changes stay unresolved. The UI model receives canonical IDs and source snippets but cannot change calculations. Generated action messages are resolved to IDs in the current browser review. Draft construction checks current supported selections and computes the selected subtotal again.

At the point of export, the invariant is: a current-revision checked review, matched purchase and supplier, and supported cited issue IDs must exist. Recovery scenario: if a new amendment arrives during a stream, the prior request is aborted and its output cannot restore the old draft. Custom documents are still present for retry. The current implementation does not authenticate claimed message authors and does not provide production-grade parsing, access control, or rate limiting. It should not be publicly deployed with an unrestricted live endpoint.

Generated components receive the verified current review through React context. Model-supplied IDs are looked up there. A generated clean-match component is hidden unless the deterministic result is checked with zero delta and no issues. Model text cannot supply totals or release an unresolved hold.

# Deployment preparation

Target: a protected Vercel preview of this Next.js repository, after live OpenUI access works. Next.js is auto-detected. Use Node 24, `npm ci`, and the committed lockfile. Configure `THESYS_API_KEY` only as a server-side Vercel environment variable. Never use a `NEXT_PUBLIC_` key or commit it.

Before enabling a public route, set an account-side spend limit and a durable rate limit or restrict the preview with Vercel Deployment Protection. The current `/api/review` has input size and provider timeout caps but no cross-instance rate limiter. A single serverless instance's memory would not safely enforce a public budget. Keep the preview protected until that gate exists and the owner authorizes access.

Run `scripts/check.sh` on the final commit. Then test the preview from a fresh browser: original sample, accepted amendment, supplier-only hold, corrected invoice, custom input, current-revision download, mobile width, and actual streamed OpenUI components/actions. Inspect server logs for errors without recording raw source text or keys. Record the verified URL and revision only after it works. Do not claim deployment from a local build.

The bundled `public/sample-invoice.pdf` is synthetic. Monid can consume it only at a public HTTPS URL after a suitable preview exists. Inspection identified `context.dev /parse` at a $0.002 base call, no OCR needed for the text PDF. Its optional integration remains unexecuted. Do not select the Monid award without an actual extraction in the app and a shown result.

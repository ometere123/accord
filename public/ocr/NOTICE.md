# Self-hosted OCR assets

Accord bundles Tesseract.js 6.0.1 (`worker.min.js`) and Tesseract.js Core 6.0.1 SIMD LSTM runtime assets, both Apache-2.0. Source package metadata and license are in `node_modules/tesseract.js` and `node_modules/tesseract.js-core`.

The English `tessdata_fast` model is from `tesseract-ocr/tessdata_fast`, pinned to commit `87416418657359cb625c412a48b6e1d6d41c29bd` (Apache-2.0). Its uncompressed SHA-256 is `7d4322bd2a7749724879683fc3912cb542f19906c83bcc1a52132556427170b2`.

All runtime, language and worker assets are served from Accord's own origin. OCR is performed in the browser; Accord does not upload image bytes to an OCR service.

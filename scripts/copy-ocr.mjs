// Copies the OCR engine and English language data into public/ocr so that
// scanned PDFs can be read on the device, with nothing fetched from a CDN.
// Runs automatically before `npm run dev` and `npm run build`.
import { cpSync, existsSync, mkdirSync } from 'node:fs'

const out = 'public/ocr'
mkdirSync(`${out}/lang`, { recursive: true })

const copy = (from, to) => {
  if (!existsSync(from)) {
    console.warn(`[ocr] missing ${from} - run "npm install" first`)
    return
  }
  cpSync(from, to)
}

copy('node_modules/tesseract.js/dist/worker.min.js', `${out}/worker.min.js`)
for (const f of ['tesseract-core-lstm', 'tesseract-core-simd-lstm', 'tesseract-core-relaxedsimd-lstm']) {
  copy(`node_modules/tesseract.js-core/${f}.wasm.js`, `${out}/${f}.wasm.js`)
}
copy('node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz', `${out}/lang/eng.traineddata.gz`)

import { getFile, getDoc, savePages } from './library'
import { renderPage } from './pdf'

/*
 * On-device OCR with Tesseract. The engine and the English language data are
 * copied into /ocr by scripts/copy-ocr.mjs, so nothing is fetched from a CDN.
 */

/** Reads the pages in [from, to] that have no text, one at a time, saving after each page. */
export async function ocrPages(
  docId: string,
  from: number,
  to: number,
  onProgress: (done: number, total: number) => void,
  shouldStop: () => boolean,
): Promise<string[]> {
  const doc = await getDoc(docId)
  const file = await getFile(docId)
  if (!doc || !file) throw new Error('The original file is not stored on this device, so scanned pages cannot be read.')

  const todo: number[] = []
  for (let p = from; p <= to; p++) if (!doc.data.pages[p - 1]) todo.push(p)
  const pages = [...doc.data.pages]
  if (!todo.length) return pages

  const { createWorker } = await import('tesseract.js')
  const base = new URL('ocr/', document.baseURI).href
  const worker = await createWorker('eng', 1, {
    workerPath: `${base}worker.min.js`,
    corePath: base,
    langPath: `${base}lang`,
    gzip: true,
  })
  try {
    let done = 0
    onProgress(0, todo.length)
    for (const p of todo) {
      if (shouldStop()) break
      const canvas = await renderPage(file, p)
      const { data } = await worker.recognize(canvas)
      pages[p - 1] = data.text.replace(/[ \t]+/g, ' ').trim()
      await savePages(docId, pages)
      onProgress(++done, todo.length)
    }
  } finally {
    await worker.terminate()
  }
  return pages
}

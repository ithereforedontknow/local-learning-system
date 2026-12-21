import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import type { DocData } from './library'

/*
 * PDF reading happens entirely in the browser with pdf.js.
 * The file is never uploaded anywhere.
 */

export const MAX_BYTES = 60 * 1024 * 1024

type Pdfjs = typeof import('pdfjs-dist')
let lib: Promise<Pdfjs> | null = null

function pdfjs(): Promise<Pdfjs> {
  lib ??= import('pdfjs-dist').then((m) => {
    m.GlobalWorkerOptions.workerSrc = workerUrl
    return m
  })
  return lib
}

/** A page with fewer characters than this is treated as a picture with no text (a scan). */
const MIN_TEXT = 20

export async function readPdf(
  file: Blob,
  onProgress: (done: number, total: number) => void,
): Promise<{ data: DocData; scanned: number }> {
  const m = await pdfjs()
  const task = m.getDocument({ data: new Uint8Array(await file.arrayBuffer()) })
  const pdf = await task.promise
  const pages: string[] = []
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const content = await page.getTextContent()
    let text = ''
    for (const item of content.items) {
      if ('str' in item) text += item.str + (item.hasEOL ? '\n' : ' ')
    }
    text = text.replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').trim()
    pages.push(text.length >= MIN_TEXT ? text : '')
    page.cleanup()
    onProgress(i, pdf.numPages)
  }

  const outline: DocData['outline'] = []
  try {
    for (const o of (await pdf.getOutline()) ?? []) {
      let dest = o.dest
      if (typeof dest === 'string') dest = await pdf.getDestination(dest)
      if (Array.isArray(dest) && dest[0]) {
        const idx = typeof dest[0] === 'object' ? await pdf.getPageIndex(dest[0]) : Number(dest[0])
        outline.push({ title: o.title.trim().slice(0, 80), page: idx + 1 })
      }
    }
  } catch {
    /* no usable chapter list; pages are grouped instead */
  }

  const scanned = pages.filter((p) => !p).length
  void task.destroy()
  return { data: { pages, outline, hasFile: scanned > 0 }, scanned }
}

/** Draws one page to a canvas so it can be read by the OCR engine. */
export async function renderPage(file: Blob, pageNumber: number): Promise<HTMLCanvasElement> {
  const m = await pdfjs()
  const task = m.getDocument({ data: new Uint8Array(await file.arrayBuffer()) })
  const pdf = await task.promise
  try {
    const page = await pdf.getPage(pageNumber)
    const viewport = page.getViewport({ scale: 2 })
    const canvas = document.createElement('canvas')
    canvas.width = Math.floor(viewport.width)
    canvas.height = Math.floor(viewport.height)
    await page.render({ canvasContext: canvas.getContext('2d')!, viewport, canvas }).promise
    return canvas
  } finally {
    void task.destroy()
  }
}

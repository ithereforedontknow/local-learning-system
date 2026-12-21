import type { QuizMcq } from '../types'
import { del, get, set } from './storage'

/*
 * "Your library": files and pasted text the learner adds themselves.
 * Everything here lives in this browser only. It is never synced.
 */

export interface DocMeta {
  id: string
  title: string
  kind: 'pdf' | 'text'
  pages: number
  addedAt: number
}

export interface DocData {
  /** Text of each page, index 0 is page 1. An empty string means no text was found (a scan). */
  pages: string[]
  outline: { title: string; page: number }[]
  /** True when the original PDF is kept so scanned pages can be read later. */
  hasFile: boolean
}

export interface SetQuestion extends QuizMcq {
  page?: number
}

export interface SetCard {
  front: string
  back: string
  page?: number
}

export interface PracticeSet {
  id: string
  docId: string
  title: string
  from: number
  to: number
  createdAt: number
  how: 'ai' | 'blanks'
  quiz: SetQuestion[]
  cards: SetCard[]
}

const newId = () => Math.random().toString(36).slice(2, 10)

/* ---------- documents ---------- */

export async function listDocs(): Promise<DocMeta[]> {
  return (await get<DocMeta[]>('lib:index')) ?? []
}

export async function getDoc(id: string): Promise<{ meta: DocMeta; data: DocData } | null> {
  const [docs, data] = await Promise.all([listDocs(), get<DocData>(`lib:doc:${id}`)])
  const meta = docs.find((d) => d.id === id)
  return meta && data ? { meta, data } : null
}

export async function addDoc(title: string, kind: DocMeta['kind'], data: DocData, file?: Blob): Promise<DocMeta> {
  const meta: DocMeta = { id: newId(), title, kind, pages: data.pages.length, addedAt: Date.now() }
  await set(`lib:doc:${meta.id}`, data)
  if (file) await set(`lib:file:${meta.id}`, file)
  await set('lib:index', [meta, ...(await listDocs())])
  return meta
}

export async function savePages(id: string, pages: string[]): Promise<void> {
  const data = await get<DocData>(`lib:doc:${id}`)
  if (data) await set(`lib:doc:${id}`, { ...data, pages })
}

export const getFile = (id: string) => get<Blob>(`lib:file:${id}`)

export async function removeDoc(id: string): Promise<string[]> {
  await Promise.all([del(`lib:doc:${id}`), del(`lib:file:${id}`)])
  await set('lib:index', (await listDocs()).filter((d) => d.id !== id))
  const sets = await listSets()
  const gone = sets.filter((s) => s.docId === id)
  await set('lib:sets', sets.filter((s) => s.docId !== id))
  return gone.map((s) => s.id)
}

/* ---------- practice sets ---------- */

export async function listSets(): Promise<PracticeSet[]> {
  return (await get<PracticeSet[]>('lib:sets')) ?? []
}

export async function addSet(s: Omit<PracticeSet, 'id' | 'createdAt'>): Promise<PracticeSet> {
  const made: PracticeSet = { ...s, id: newId(), createdAt: Date.now() }
  await set('lib:sets', [made, ...(await listSets())])
  return made
}

export async function removeSet(id: string): Promise<void> {
  await set('lib:sets', (await listSets()).filter((s) => s.id !== id))
}

/** Review-card ids for a set look like `lib:<setId>#<n>`. */
export const setCardId = (setId: string, n: number) => `lib:${setId}#${n}`

/* ---------- splitting a document into sections ---------- */

export interface Section {
  title: string
  from: number
  to: number
}

/** Uses the PDF's own chapter list when it has one, otherwise groups of 5 pages. */
export function sectionsFor(data: DocData): Section[] {
  const total = data.pages.length
  const marks = [...data.outline].filter((o) => o.page >= 1 && o.page <= total).sort((a, b) => a.page - b.page)
  const unique = marks.filter((m, i) => i === 0 || m.page !== marks[i - 1].page)
  if (unique.length >= 2) {
    return unique.map((m, i) => ({
      title: m.title,
      from: m.page,
      to: i + 1 < unique.length ? Math.max(m.page, unique[i + 1].page - 1) : total,
    }))
  }
  const out: Section[] = []
  for (let from = 1; from <= total; from += 5) {
    const to = Math.min(total, from + 4)
    out.push({ title: from === to ? `Page ${from}` : `Pages ${from} to ${to}`, from, to })
  }
  return out
}

export const wordCount = (text: string) => (text.trim() ? text.trim().split(/\s+/).length : 0)

/** Splits pasted text into page-sized pieces (about 350 words) at paragraph breaks. */
export function paginate(text: string): string[] {
  const paras = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
  const pages: string[] = []
  let cur: string[] = []
  let words = 0
  for (const p of paras) {
    const w = wordCount(p)
    if (words + w > 350 && cur.length) {
      pages.push(cur.join('\n\n'))
      cur = []
      words = 0
    }
    cur.push(p)
    words += w
  }
  if (cur.length) pages.push(cur.join('\n\n'))
  return pages.length ? pages : ['']
}

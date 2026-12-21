import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Copy, ScanText, Sparkles, X } from 'lucide-react'
import { Button, Notice, PageTitle, Spinner } from '../components/ui'
import { aiReady, errMsg, PROVIDERS } from '../lib/ai'
import { makeBlank, sentencesOf } from '../lib/cloze'
import { dayKey } from '../lib/progress'
import { addSet, getDoc, listSets, sectionsFor, setCardId, wordCount, type DocData, type DocMeta, type PracticeSet, type SetCard } from '../lib/library'
import { ocrPages } from '../lib/ocr'
import { savePages } from '../lib/library'
import { generateSet, MAX_WORDS, summarize } from '../lib/practice'
import { useApp } from '../store/AppContext'
import type { AppState } from '../types'

const field = 'rounded-md border border-line bg-transparent px-3 py-2 text-sm outline-none transition-colors focus:border-ink'

const SIZES = {
  short: { label: 'Short: 5 questions, 6 cards', quiz: 5, cards: 6 },
  long: { label: 'Longer: 10 questions, 12 cards', quiz: 10, cards: 12 },
}

/** Adds a set's cards to the daily Review so they come back on a spaced schedule. */
function withCards(s: AppState, setId: string, cards: SetCard[]): AppState {
  const added = Object.fromEntries(cards.map((_, i) => [setCardId(setId, i), { box: 1, due: dayKey(), at: Date.now() }]))
  return { ...s, cards: { ...s.cards, ...added } }
}

export function DocView({ id }: { id: string }) {
  const { state, update, go } = useApp()
  const [doc, setDoc] = useState<{ meta: DocMeta; data: DocData } | null | undefined>(undefined)
  const [sets, setSets] = useState<PracticeSet[]>([])
  const [from, setFrom] = useState(1)
  const [to, setTo] = useState(1)
  const [size, setSize] = useState<keyof typeof SIZES>('short')
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [summary, setSummary] = useState('')
  const [editPage, setEditPage] = useState(1)
  const [draft, setDraft] = useState<SetCard[]>([])
  const [pick, setPick] = useState<number | null>(null)
  const [ocr, setOcr] = useState<{ done: number; total: number } | null>(null)
  const stop = useRef(false)

  useEffect(() => {
    void Promise.all([getDoc(id), listSets()]).then(([d, all]) => {
      setDoc(d)
      setSets(all.filter((s) => s.docId === id))
      if (d) {
        const first = sectionsFor(d.data)[0]
        setFrom(first.from)
        setTo(first.to)
        setEditPage(first.from)
      }
    })
  }, [id])

  const sections = useMemo(() => (doc ? sectionsFor(doc.data) : []), [doc])
  const picked = useMemo(() => {
    if (!doc) return { text: [] as { page: number; text: string }[], words: 0, missing: 0 }
    const text: { page: number; text: string }[] = []
    let missing = 0
    for (let p = from; p <= to; p++) {
      const t = doc.data.pages[p - 1]
      if (t) text.push({ page: p, text: t })
      else missing++
    }
    return { text, words: text.reduce((n, t) => n + wordCount(t.text), 0), missing }
  }, [doc, from, to])
  const sentences = useMemo(() => sentencesOf(picked.text.map((t) => t.text).join(' ')).slice(0, 80), [picked])

  if (doc === undefined) return <Spinner />
  if (doc === null)
    return (
      <div>
        <p className="text-muted">This file is no longer in your library.</p>
        <Button className="mt-4" onClick={() => go({ name: 'library' })}>
          Back to your library
        </Button>
      </div>
    )

  const total = doc.data.pages.length
  const clamp = (n: number) => Math.min(total, Math.max(1, Math.round(n) || 1))
  const ai = state.ai
  const ready = aiReady(ai)
  const provider = PROVIDERS[ai.provider]
  const tooLong = picked.words > MAX_WORDS
  const range = from === to ? `page ${from}` : `pages ${from} to ${to}`
  const label = sections.find((s) => s.from === from && s.to === to)?.title ?? (from === to ? `Page ${from}` : `Pages ${from} to ${to}`)
  const setTitle = `${doc.meta.title}: ${label}`

  const finish = async (how: PracticeSet['how'], quiz: PracticeSet['quiz'], cards: SetCard[]) => {
    const made = await addSet({ docId: id, title: setTitle, from, to, how, quiz, cards })
    update((s) => withCards(s, made.id, cards))
    go({ name: 'set', id: made.id })
  }

  const runAi = async () => {
    setError('')
    setBusy('Writing your practice set. This can take up to a minute.')
    try {
      const out = await generateSet(ai, doc.meta.title, picked.text, SIZES[size])
      await finish('ai', out.quiz, out.cards)
    } catch (e) {
      setError(errMsg(e))
    } finally {
      setBusy('')
    }
  }

  const runSummary = async () => {
    setError('')
    setSummary('')
    setBusy('Summarising…')
    try {
      setSummary(await summarize(ai, doc.meta.title, picked.text))
    } catch (e) {
      setError(errMsg(e))
    } finally {
      setBusy('')
    }
  }

  const runOcr = async () => {
    setError('')
    stop.current = false
    setOcr({ done: 0, total: picked.missing })
    try {
      const pages = await ocrPages(id, from, to, (done, t) => setOcr({ done, total: t }), () => stop.current)
      setDoc({ ...doc, data: { ...doc.data, pages } })
    } catch (e) {
      setError(`Could not read the scanned pages. ${errMsg(e)}`)
    } finally {
      setOcr(null)
    }
  }

  const saveEdit = async (page: number, text: string) => {
    if (text.trim() === (doc.data.pages[page - 1] ?? '')) return
    const pages = [...doc.data.pages]
    pages[page - 1] = text.trim()
    await savePages(id, pages)
    setDoc({ ...doc, data: { ...doc.data, pages } })
  }

  return (
    <div className="animate-fade-up">
      <button className="mb-4 inline-flex cursor-pointer items-center gap-1 text-sm text-muted hover:text-ink" onClick={() => go({ name: 'library' })}>
        <ArrowLeft className="h-4 w-4" /> Your library
      </button>
      <PageTitle sub={`${total} ${total === 1 ? 'page' : 'pages'}. Choose the part you want to practise.`}>{doc.meta.title}</PageTitle>

      {/* 1. choose the part */}
      <section className="space-y-3">
        <h2 className="font-head text-lg font-bold">1. Choose what to practise</h2>
        <select
          className={`${field} w-full`}
          aria-label="Chapter"
          value={sections.find((s) => s.from === from && s.to === to)?.from ?? ''}
          onChange={(e) => {
            const s = sections.find((x) => x.from === Number(e.target.value))
            if (s) {
              setFrom(s.from)
              setTo(s.to)
              setEditPage(s.from)
            }
          }}
        >
          <option value="" disabled>
            Custom pages
          </option>
          {sections.map((s) => (
            <option key={s.from} value={s.from}>
              {s.title} ({s.from === s.to ? `p. ${s.from}` : `pp. ${s.from} to ${s.to}`})
            </option>
          ))}
        </select>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <label className="flex items-center gap-2">
            From page
            <input className={`${field} w-20`} type="number" min={1} max={total} value={from} onChange={(e) => { const v = clamp(Number(e.target.value)); setFrom(v); if (v > to) setTo(v) }} />
          </label>
          <label className="flex items-center gap-2">
            to
            <input className={`${field} w-20`} type="number" min={1} max={total} value={to} onChange={(e) => { const v = clamp(Number(e.target.value)); setTo(v); if (v < from) setFrom(v) }} />
          </label>
          <span className="text-muted">{picked.words.toLocaleString()} words</span>
        </div>

        {picked.missing > 0 && (
          <div className="rounded-md border border-line p-4 text-sm">
            <p>
              {picked.missing} {picked.missing === 1 ? 'page here has' : 'pages here have'} no readable text, so {picked.missing === 1 ? 'it looks' : 'they look'} like a scan.
              {doc.data.hasFile
                ? ' You can read it on this device. It takes a few seconds per page, and nothing leaves your computer.'
                : ' The original file was not kept, so these pages cannot be read.'}
            </p>
            {doc.data.hasFile && (
              <div className="mt-3 flex items-center gap-3">
                {ocr ? (
                  <>
                    <span className="animate-pulse text-muted">
                      Reading page {Math.min(ocr.done + 1, ocr.total)} of {ocr.total}…
                    </span>
                    <Button onClick={() => (stop.current = true)}>
                      <X className="h-4 w-4" /> Stop
                    </Button>
                  </>
                ) : (
                  <Button onClick={() => void runOcr()}>
                    <ScanText className="h-4 w-4" /> Read scanned pages
                  </Button>
                )}
              </div>
            )}
          </div>
        )}

        {picked.text.length > 0 && (
          <details className="rounded-md border border-line p-3 text-sm">
            <summary className="cursor-pointer font-bold">Check the text we found</summary>
            <p className="mt-2 text-muted">Scans and unusual layouts can come out wrong. Fix any page here before you make practice.</p>
            <div className="mt-3 flex items-center gap-2">
              <Button onClick={() => setEditPage((p) => Math.max(from, p - 1))} disabled={editPage <= from}>
                Previous
              </Button>
              <span>Page {editPage}</span>
              <Button onClick={() => setEditPage((p) => Math.min(to, p + 1))} disabled={editPage >= to}>
                Next
              </Button>
            </div>
            <textarea
              key={`${editPage}-${doc.data.pages[editPage - 1]?.length ?? 0}`}
              className={`${field} mt-3 h-56 w-full resize-y`}
              defaultValue={doc.data.pages[editPage - 1] ?? ''}
              onBlur={(e) => void saveEdit(editPage, e.target.value)}
              aria-label={`Text of page ${editPage}`}
            />
          </details>
        )}
      </section>

      {/* 2. make practice */}
      <section className="mt-10 space-y-3">
        <h2 className="font-head text-lg font-bold">2. Make practice</h2>
        {ready ? (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <select className={field} aria-label="Size" value={size} onChange={(e) => setSize(e.target.value as keyof typeof SIZES)}>
                {Object.entries(SIZES).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
              <Button variant="primary" disabled={!!busy || picked.words === 0 || tooLong || picked.missing > 0} onClick={() => void runAi()}>
                <Sparkles className="h-4 w-4" /> Make with AI
              </Button>
            </div>
            <p className="text-sm text-muted">
              {ai.provider === 'ollama'
                ? `The text of ${range} goes to the model running on your computer. Nothing leaves it.`
                : `This sends the text of ${range} to ${provider.label}. ${ai.provider === 'gemini' ? 'On the free tier, Google may use it to improve its products. ' : ''}Paid keys may cost a little.`}
            </p>
            {tooLong && <Notice>That is more than {MAX_WORDS.toLocaleString()} words. Choose fewer pages to keep it accurate and affordable.</Notice>}
            {picked.missing > 0 && !tooLong && <p className="text-sm text-muted">Read the scanned pages first, or choose pages that have text.</p>}
          </>
        ) : (
          <p className="rounded-md bg-callout p-4 text-sm text-muted">
            Quiz questions need the AI tutor. Turn it on in Settings when you are ready. You can still make fill-in-the-blank cards below with no AI at all.
          </p>
        )}

        <details className="rounded-md border border-line p-3 text-sm">
          <summary className="cursor-pointer font-bold">Make fill-in-the-blank cards yourself (no AI)</summary>
          <p className="mt-2 text-muted">Tap a sentence, then tap the word to hide.</p>
          {sentences.length === 0 ? (
            <p className="mt-3 text-muted">No sentences found in these pages.</p>
          ) : (
            <ul className="mt-3 max-h-80 space-y-1 overflow-y-auto">
              {sentences.map((s, i) => (
                <li key={i}>
                  <button className={`w-full cursor-pointer rounded-md px-2 py-1.5 text-left transition-colors hover:bg-hover ${pick === i ? 'bg-hover' : ''}`} onClick={() => setPick(pick === i ? null : i)}>
                    {s}
                  </button>
                  {pick === i && (
                    <div className="flex animate-fade-in flex-wrap gap-1.5 px-2 py-2">
                      {s.split(' ').map((w, wi) =>
                        w.replace(/[^\p{L}\p{N}]/gu, '').length > 2 ? (
                          <button
                            key={wi}
                            className="cursor-pointer rounded-full border border-line px-2.5 py-0.5 transition-colors hover:bg-ink hover:text-paper"
                            onClick={() => {
                              setDraft((d) => [...d, makeBlank(s, wi)])
                              setPick(null)
                            }}
                          >
                            {w}
                          </button>
                        ) : null,
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
          {draft.length > 0 && (
            <div className="mt-4 space-y-2 border-t border-line pt-3">
              <div className="font-bold">Your cards ({draft.length})</div>
              {draft.map((c, i) => (
                <div key={i} className="flex items-start gap-2 rounded-md bg-callout p-2">
                  <span className="flex-1">{c.front}</span>
                  <button className="cursor-pointer text-muted hover:text-bad" aria-label="Remove card" onClick={() => setDraft((d) => d.filter((_, j) => j !== i))}>
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <Button variant="primary" onClick={() => void finish('blanks', [], draft)}>
                Save {draft.length} {draft.length === 1 ? 'card' : 'cards'}
              </Button>
            </div>
          )}
        </details>
      </section>

      {/* 3. optional summary */}
      <section className="mt-10 space-y-3">
        <h2 className="font-head text-lg font-bold">Optional: a summary</h2>
        <p className="text-sm text-muted">Summaries are not made unless you ask. Practising from memory usually helps more than reading a summary.</p>
        <Button disabled={!ready || !!busy || picked.words === 0 || tooLong} onClick={() => void runSummary()}>
          Summarise {range}
        </Button>
        {summary && (
          <div className="animate-fade-in whitespace-pre-wrap rounded-md bg-callout p-4 text-sm leading-relaxed">
            {summary}
            <div className="mt-3">
              <Button onClick={() => void navigator.clipboard?.writeText(summary)}>
                <Copy className="h-4 w-4" /> Copy
              </Button>
            </div>
          </div>
        )}
      </section>

      {busy && <p className="mt-6 animate-pulse text-sm text-muted">{busy}</p>}
      {error && (
        <div className="mt-6">
          <Notice>{error}</Notice>
        </div>
      )}

      {sets.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-2 font-head text-lg font-bold">Practice sets from this file</h2>
          <ul className="space-y-2">
            {sets.map((s) => (
              <li key={s.id}>
                <button className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-md border border-line px-4 py-3 text-left transition-colors hover:bg-hover" onClick={() => go({ name: 'set', id: s.id })}>
                  <span className="min-w-0 truncate font-bold">{s.title}</span>
                  <span className="shrink-0 text-xs text-muted">
                    {s.quiz.length} questions · {s.cards.length} cards
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

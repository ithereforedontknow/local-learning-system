import { useEffect, useMemo, useRef, useState } from 'react'
import { Search as SearchIcon, StickyNote } from 'lucide-react'
import { SUBJECTS, getSubject, stageLabel, topicsFor } from '../data/curriculum'
import { hasContent } from '../lib/content'
import { isUnlocked } from '../lib/progress'
import { allNotes } from '../lib/notes'
import { useApp } from '../store/AppContext'

interface Hit {
  key: string
  title: string
  detail: string
  subjectId: string
  topicId: string
  note?: boolean
}

export const OPEN_SEARCH = 'reel:search'

/** Ctrl+K or Cmd+K: jump to any topic or note by typing a few letters. */
export function Search() {
  const { state, go } = useApp()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const [notes, setNotes] = useState<Record<string, string>>({})
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      } else if (e.key === 'Escape') setOpen(false)
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN_SEARCH, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(OPEN_SEARCH, onOpen)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    setQ('')
    setSel(0)
    void allNotes().then(setNotes)
    setTimeout(() => inputRef.current?.focus(), 0)
  }, [open])

  const topics = useMemo<Hit[]>(
    () =>
      SUBJECTS.filter((s) => state.subjects[s.id] && hasContent(s.id)).flatMap((s) =>
        topicsFor(s.id)
          .filter((t) => isUnlocked(state.subjects[s.id], t))
          .map((t) => ({
          key: t.id,
          title: t.title,
          detail: `${s.name} · ${stageLabel(t.stage)}`,
          subjectId: s.id,
          topicId: t.id,
        })),
      ),
    [state.subjects],
  )

  const hits = useMemo<Hit[]>(() => {
    const term = q.trim().toLowerCase()
    if (!term) return topics.slice(0, 8)
    const byTitle = topics.filter((t) => t.title.toLowerCase().includes(term) || t.detail.toLowerCase().includes(term))
    const byNote: Hit[] = Object.entries(notes)
      .filter(([, text]) => text.toLowerCase().includes(term))
      .flatMap(([topicId, text]) => {
        const subjectId = topicId.split(':')[0]
        const topic = topicsFor(subjectId).find((t) => t.id === topicId)
        if (!topic || !getSubject(subjectId)) return []
        const i = text.toLowerCase().indexOf(term)
        const snippet = text.slice(Math.max(0, i - 20), i + 60).replace(/\s+/g, ' ')
        return [{ key: `note:${topicId}`, title: topic.title, detail: `Note: …${snippet}…`, subjectId, topicId, note: true }]
      })
    return [...byTitle, ...byNote].slice(0, 12)
  }, [q, topics, notes])

  useEffect(() => setSel(0), [q])

  if (!open || !state.profile) return null

  const choose = (h: Hit) => {
    setOpen(false)
    go({ name: 'topic', subjectId: h.subjectId, topicId: h.topicId })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-[12vh] animate-fade-in" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-label="Search"
        className="w-full max-w-lg animate-pop overflow-hidden rounded-xl border border-line bg-paper shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <SearchIcon className="h-4 w-4 text-muted" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setSel((s) => Math.min(s + 1, hits.length - 1))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setSel((s) => Math.max(s - 1, 0))
              } else if (e.key === 'Enter' && hits[sel]) choose(hits[sel])
            }}
            placeholder="Search topics and notes"
            aria-label="Search topics and notes"
            className="flex-1 bg-transparent text-sm outline-none"
          />
          <kbd className="hidden rounded border border-line px-1.5 text-xs text-muted sm:block">Esc</kbd>
        </div>
        <ul className="max-h-80 overflow-y-auto p-1.5">
          {hits.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">Nothing found.</li>}
          {hits.map((h, i) => (
            <li key={h.key}>
              <button
                onClick={() => choose(h)}
                onMouseEnter={() => setSel(i)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-left ${i === sel ? 'bg-hover' : ''}`}
              >
                {h.note && <StickyNote className="h-4 w-4 shrink-0 text-muted" />}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{h.title}</span>
                  <span className="block truncate text-xs text-muted">{h.detail}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

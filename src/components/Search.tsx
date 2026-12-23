import { useEffect, useMemo, useRef, useState } from 'react'
import {
  BookOpen,
  Cloud,
  FileText,
  Home,
  Layers,
  Library,
  Palette,
  Search as SearchIcon,
  Settings,
  Sparkles,
  StickyNote,
  Target,
  Timer,
  type LucideIcon,
} from 'lucide-react'
import { SUBJECTS, getSubject, stageLabel, topicsFor } from '../data/curriculum'
import { hasContent } from '../lib/content'
import { listDocs, listSets } from '../lib/library'
import { allNotes } from '../lib/notes'
import { isUnlocked } from '../lib/progress'
import { useApp } from '../store/AppContext'
import { useFocus } from '../store/FocusContext'
import type { View } from '../types'

interface Hit {
  key: string
  title: string
  detail: string
  Icon: LucideIcon
  run: () => void
}

export const OPEN_SEARCH = 'reel:search'

const isPhone = () => window.matchMedia('(max-width: 767px)').matches

const STOP = new Set(['the', 'and', 'for', 'how', 'can', 'want', 'make', 'get', 'with', 'from', 'that', 'this', 'what', 'where', 'need', 'please'])
const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w))

interface Action {
  title: string
  detail: string
  keys: string
  Icon: LucideIcon
  to?: View
  focus?: boolean
}

/** Things you can do in the app, found by describing them in your own words. */
const ACTIONS: Action[] = [
  { title: "Today's plan", detail: 'Cards, mistakes and your next lesson in about 10 minutes', keys: 'today plan session study daily what should i study start next routine', Icon: Target, to: { name: 'today' } },
  { title: 'Review flashcards', detail: 'Cards that are due today', keys: 'review flashcards cards due spaced repeat practice memory remember', Icon: Layers, to: { name: 'review' } },
  { title: 'Practice my mistakes', detail: 'Questions you got wrong', keys: 'mistakes wrong errors incorrect missed fix practice weak', Icon: Target, to: { name: 'mistakes' } },
  { title: 'Your notes', detail: 'Everything you wrote on topics', keys: 'notes write notebook jot', Icon: StickyNote, to: { name: 'notes' } },
  { title: 'Your library', detail: 'Add a PDF or paste text for quizzes and cards', keys: 'library pdf upload textbook book import scan own file paste text document ocr', Icon: Library, to: { name: 'library' } },
  { title: 'Change theme or font', detail: 'Settings: colours, dark mode, reading font', keys: 'theme dark night light mode colour color font text size width appearance look nord mocha sepia', Icon: Palette, to: { name: 'settings' } },
  { title: 'Back up or restore my data', detail: 'Settings: download or load a backup', keys: 'backup back export import restore save download data lost transfer device move', Icon: Cloud, to: { name: 'settings' } },
  { title: 'Set up the AI tutor', detail: 'Settings: optional, off by default', keys: 'ai tutor key gemini chat assistant ollama openai anthropic help ask', Icon: Sparkles, to: { name: 'settings' } },
  { title: 'Daily goal and focus lengths', detail: 'Settings', keys: 'daily goal target pomodoro minutes break length study time plan', Icon: Target, to: { name: 'settings' } },
  { title: 'Start a focus timer', detail: 'Pomodoro, keeps running while you browse', keys: 'focus timer pomodoro concentrate study start break', Icon: Timer, focus: true },
  { title: 'Home', detail: 'Pick up where you left off', keys: 'home start continue dashboard progress', Icon: Home, to: { name: 'home' } },
  { title: 'Settings', detail: 'Name, themes, AI, backup', keys: 'settings preferences options account name profile erase delete reset', Icon: Settings, to: { name: 'settings' } },
]

const QUICK = ['Review flashcards', 'Your library', 'Change theme or font', 'Back up or restore my data']

function useHits(q: string, onDone: () => void) {
  const { state, go } = useApp()
  const focus = useFocus()
  const [notes, setNotes] = useState<Record<string, string>>({})
  const [docs, setDocs] = useState<{ id: string; title: string; kind: string }[]>([])
  const [sets, setSets] = useState<{ id: string; title: string }[]>([])

  useEffect(() => {
    void allNotes().then(setNotes).catch(() => undefined)
    void listDocs().then(setDocs).catch(() => undefined)
    void listSets().then(setSets).catch(() => undefined)
  }, [])

  const open = (v: View) => () => {
    onDone()
    go(v)
  }

  const actions = useMemo<Hit[]>(
    () =>
      ACTIONS.map((a) => ({
        key: `action:${a.title}`,
        title: a.title,
        detail: a.detail,
        Icon: a.Icon,
        run: a.focus
          ? () => {
              onDone()
              focus.start()
            }
          : open(a.to!),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  const topics = useMemo<Hit[]>(
    () =>
      SUBJECTS.filter((s) => state.subjects[s.id] && hasContent(s.id)).flatMap((s) =>
        topicsFor(s.id)
          .filter((t) => isUnlocked(state.subjects[s.id], t))
          .map((t) => ({
            key: t.id,
            title: t.title,
            detail: `${s.name} · ${stageLabel(t.stage)}`,
            Icon: BookOpen,
            run: open({ name: 'topic', subjectId: s.id, topicId: t.id }),
          })),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.subjects],
  )

  const subjects = useMemo<Hit[]>(
    () =>
      SUBJECTS.filter((s) => state.subjects[s.id]).map((s) => ({
        key: `subject:${s.id}`,
        title: s.name,
        detail: 'Subject',
        Icon: BookOpen,
        run: open({ name: 'subject', id: s.id }),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.subjects],
  )

  const library = useMemo<Hit[]>(
    () => [
      ...docs.map((d) => ({ key: `doc:${d.id}`, title: d.title, detail: d.kind === 'pdf' ? 'Library · PDF' : 'Library · Text', Icon: FileText, run: open({ name: 'doc', id: d.id }) })),
      ...sets.map((s) => ({ key: `set:${s.id}`, title: s.title, detail: 'Library · Practice set', Icon: Layers, run: open({ name: 'set', id: s.id }) })),
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [docs, sets],
  )

  const term = q.trim().toLowerCase()
  const ws = words(q)

  const results = useMemo<Hit[]>(() => {
    if (!term) return []
    const has = (h: Hit) => `${h.title} ${h.detail}`.toLowerCase().includes(term)
    const direct = [...subjects, ...topics, ...library].filter(has)

    const noteHits: Hit[] = Object.entries(notes)
      .filter(([, text]) => text.toLowerCase().includes(term))
      .flatMap(([topicId, text]) => {
        const subjectId = topicId.split(':')[0]
        const topic = topicsFor(subjectId).find((t) => t.id === topicId)
        if (!topic || !getSubject(subjectId)) return []
        const i = text.toLowerCase().indexOf(term)
        const snippet = text.slice(Math.max(0, i - 20), i + 60).replace(/\s+/g, ' ')
        return [{ key: `note:${topicId}`, title: topic.title, detail: `Note: …${snippet}…`, Icon: StickyNote, run: open({ name: 'topic', subjectId, topicId }) }]
      })

    // describe-what-you-want matching for app actions: score by how many of your words appear
    const scored = ACTIONS.map((a, i) => {
      const hay = `${a.title} ${a.keys}`.toLowerCase()
      const score = ws.filter((w) => hay.includes(w)).length
      return { h: actions[i], score }
    })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.h)

    const seen = new Set<string>()
    return [...scored.slice(0, 3), ...direct, ...noteHits, ...scored.slice(3)].filter((h) => !seen.has(h.key) && seen.add(h.key)).slice(0, 14)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [term, topics, subjects, library, notes, actions])

  const quick = actions.filter((a) => QUICK.includes(a.title))
  const suggestions = [...subjects, ...topics.slice(0, 6)]
  return { results, quick, suggestions, empty: !term }
}

/** The search box and its results. Used in the desktop popup and on the mobile Search page. */
export function SearchPanel({ page, onDone }: { page?: boolean; onDone: () => void }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const { results, quick, suggestions, empty } = useHits(q, onDone)
  const list = empty ? [...quick, ...suggestions] : results

  useEffect(() => setSel(0), [q])
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 0)
    return () => clearTimeout(t)
  }, [])

  const row = (h: Hit, i: number) => (
    <li key={h.key}>
      <button
        onClick={h.run}
        onMouseEnter={() => setSel(i)}
        className={`flex w-full cursor-pointer items-center gap-3 rounded-md px-3 ${page ? 'py-3' : 'py-2'} text-left ${i === sel ? 'bg-hover' : ''}`}
      >
        <h.Icon className="h-4 w-4 shrink-0 text-muted" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-bold">{h.title}</span>
          <span className="block truncate text-xs text-muted">{h.detail}</span>
        </span>
      </button>
    </li>
  )

  return (
    <>
      <div className={`flex items-center gap-2 ${page ? 'rounded-xl border border-line px-4 py-3' : 'border-b border-line px-4 py-3'}`}>
        <SearchIcon className="h-4 w-4 text-muted" />
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setSel((s) => Math.min(s + 1, list.length - 1))
            } else if (e.key === 'ArrowUp') {
              e.preventDefault()
              setSel((s) => Math.max(s - 1, 0))
            } else if (e.key === 'Enter' && list[sel]) list[sel].run()
          }}
          placeholder="Search, or describe what you want"
          aria-label="Search topics, notes and things to do"
          className="min-w-0 flex-1 bg-transparent text-base outline-none md:text-sm"
        />
        {!page && <kbd className="hidden rounded border border-line px-1.5 text-xs text-muted sm:block">Esc</kbd>}
      </div>
      <ul className={page ? 'mt-3' : 'max-h-80 overflow-y-auto p-1.5'}>
        {!empty && results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">Nothing found. Try other words.</li>}
        {empty && <li className="px-3 pb-1 pt-2 text-xs font-bold uppercase tracking-wider text-muted">Quick actions</li>}
        {list.map((h, i) => (
          <div key={h.key} className="contents">
            {empty && i === quick.length && <li className="px-3 pb-1 pt-3 text-xs font-bold uppercase tracking-wider text-muted">Jump to</li>}
            {row(h, i)}
          </div>
        ))}
      </ul>
      {empty && (
        <p className={`text-xs text-muted ${page ? 'mt-4 px-1' : 'border-t border-line px-4 py-2.5'}`}>
          Tip: describe what you want, like “change theme”, “back up my data” or “add a PDF”. You can also search your notes and library.
        </p>
      )}
    </>
  )
}

/** Ctrl+K or Cmd+K opens the popup on a computer. On a phone the Search page opens instead. */
export function Search() {
  const { state, go } = useApp()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const trigger = () => (isPhone() ? go({ name: 'search' }) : setOpen((o) => !o))
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        trigger()
      } else if (e.key === 'Escape') setOpen(false)
    }
    const onOpen = () => (isPhone() ? go({ name: 'search' }) : setOpen(true))
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN_SEARCH, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(OPEN_SEARCH, onOpen)
    }
  }, [go])

  if (!open || !state.profile) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-[12vh] animate-fade-in" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-label="Search"
        className="w-full max-w-lg animate-pop overflow-hidden rounded-xl border border-line bg-paper shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <SearchPanel onDone={() => setOpen(false)} />
      </div>
    </div>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { PageTitle, Spinner } from '../components/ui'
import { getSubject, getTopic } from '../data/curriculum'
import { allNotes } from '../lib/notes'
import { useApp } from '../store/AppContext'

export function NotesView() {
  const { go } = useApp()
  const [notes, setNotes] = useState<Record<string, string> | null>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let on = true
    void allNotes().then((n) => on && setNotes(n))
    return () => {
      on = false
    }
  }, [])

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return Object.entries(notes ?? {})
      .map(([topicId, text]) => {
        const subjectId = topicId.split(':')[0]
        return { topicId, subjectId, text, topic: getTopic(subjectId, topicId), subject: getSubject(subjectId) }
      })
      .filter((r) => r.topic && r.subject)
      .filter((r) => !q || r.text.toLowerCase().includes(q) || r.topic!.title.toLowerCase().includes(q))
      .sort((a, b) => a.topic!.title.localeCompare(b.topic!.title))
  }, [notes, query])

  return (
    <>
      <PageTitle sub="Everything you have written, kept on this device only.">Notes</PageTitle>

      {!notes && <Spinner label="Loading notes" />}

      {notes && Object.keys(notes).length === 0 && (
        <p className="text-muted">No notes yet. Open any topic and write in the notes box under the lesson.</p>
      )}

      {notes && Object.keys(notes).length > 0 && (
        <>
          <label className="relative mb-6 block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your notes"
              className="w-full rounded-md border border-line bg-transparent py-2 pl-9 pr-3 outline-none transition-colors focus:border-ink"
            />
          </label>

          <ul className="space-y-3">
            {rows.map((r) => (
              <li key={r.topicId} className="animate-fade-up">
                <button
                  onClick={() => go({ name: 'topic', subjectId: r.subjectId, topicId: r.topicId })}
                  className="w-full cursor-pointer rounded-md border border-line p-4 text-left transition-colors duration-150 hover:bg-hover"
                >
                  <div className="font-head font-bold">{r.topic!.title}</div>
                  <div className="text-xs text-muted">{r.subject!.name}</div>
                  <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm leading-relaxed">{r.text}</p>
                </button>
              </li>
            ))}
            {rows.length === 0 && <li className="text-muted">No notes match "{query}".</li>}
          </ul>
        </>
      )}
    </>
  )
}

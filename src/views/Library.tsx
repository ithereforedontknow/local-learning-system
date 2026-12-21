import { useEffect, useRef, useState } from 'react'
import { FileText, Plus, ShieldCheck, Trash2, Type } from 'lucide-react'
import { Button, Notice, PageTitle, Spinner } from '../components/ui'
import { addDoc, listDocs, listSets, paginate, removeDoc, type DocMeta, type PracticeSet } from '../lib/library'
import { errMsg } from '../lib/ai'
import { MAX_BYTES, readPdf } from '../lib/pdf'
import { useApp } from '../store/AppContext'

const field = 'w-full rounded-md border border-line bg-transparent px-3 py-2 text-sm outline-none transition-colors focus:border-ink'

export function Library() {
  const { go, update } = useApp()
  const [docs, setDocs] = useState<DocMeta[] | null>(null)
  const [sets, setSets] = useState<PracticeSet[]>([])
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [pasting, setPasting] = useState(false)
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const refresh = async () => {
    setDocs(await listDocs())
    setSets(await listSets())
  }
  useEffect(() => {
    void refresh()
  }, [])

  const onFile = async (file: File) => {
    setError('')
    if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') return setError('That is not a PDF file.')
    if (file.size > MAX_BYTES) return setError('That file is larger than 60 MB. Try a smaller file or split it first.')
    try {
      setBusy('Reading the PDF…')
      const { data, scanned } = await readPdf(file, (d, t) => setBusy(`Reading page ${d} of ${t}…`))
      if (scanned === data.pages.length) setBusy('This looks like a scan. It is saved, and you can read its pages on this device next.')
      const meta = await addDoc(file.name.replace(/\.pdf$/i, ''), 'pdf', data, scanned > 0 ? file : undefined)
      setBusy('')
      go({ name: 'doc', id: meta.id })
    } catch (e) {
      setBusy('')
      setError(`Could not read that PDF. ${errMsg(e)}`)
    }
  }

  const onPaste = async () => {
    const pages = paginate(text)
    if (!text.trim()) return setError('Paste some text first.')
    const meta = await addDoc(title.trim() || 'Pasted text', 'text', { pages, outline: [], hasFile: false })
    go({ name: 'doc', id: meta.id })
  }

  const remove = async (d: DocMeta) => {
    if (!confirm(`Delete "${d.title}" and its practice sets from this device?`)) return
    const goneSets = await removeDoc(d.id)
    const prefixes = goneSets.map((id) => `lib:${id}#`)
    update((s) => ({ ...s, cards: Object.fromEntries(Object.entries(s.cards).filter(([id]) => !prefixes.some((p) => id.startsWith(p)))) }))
    await refresh()
  }

  return (
    <div className="animate-fade-up">
      <PageTitle sub="Turn your own PDFs and notes into quizzes and review cards.">Your library</PageTitle>

      <div className="mb-6 flex gap-3 rounded-md bg-callout p-4 text-sm text-muted">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Your files stay on this device and are never synced. If you use the AI tutor to make quiz questions, only the pages you choose
          are sent to your AI provider. Fill-in-the-blank cards are made on the device and send nothing.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button variant="primary" onClick={() => fileRef.current?.click()} disabled={!!busy}>
          <Plus className="h-4 w-4" /> Add a PDF
        </Button>
        <Button onClick={() => setPasting((p) => !p)}>
          <Type className="h-4 w-4" /> Paste text
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0]
            e.target.value = ''
            if (f) void onFile(f)
          }}
        />
      </div>

      {busy && <p className="mt-4 animate-pulse text-sm text-muted">{busy}</p>}
      {error && (
        <div className="mt-4">
          <Notice>{error}</Notice>
        </div>
      )}

      {pasting && (
        <div className="mt-4 animate-fade-in space-y-2 rounded-md border border-line p-4">
          <input className={field} placeholder="Title (optional)" value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Title" />
          <textarea className={`${field} h-48 resize-y`} placeholder="Paste your notes or a chapter here" value={text} onChange={(e) => setText(e.target.value)} aria-label="Text" />
          <Button variant="primary" onClick={() => void onPaste()}>
            Save to library
          </Button>
        </div>
      )}

      <h2 className="mb-2 mt-10 font-head text-lg font-bold">Files</h2>
      {!docs ? (
        <Spinner />
      ) : docs.length === 0 ? (
        <p className="text-sm text-muted">Nothing here yet. Add a PDF or paste some text to begin.</p>
      ) : (
        <ul className="space-y-2">
          {docs.map((d) => (
            <li key={d.id} className="flex items-center gap-1 rounded-md border border-line transition-colors hover:bg-hover">
              <button className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 px-4 py-3 text-left" onClick={() => go({ name: 'doc', id: d.id })}>
                {d.kind === 'pdf' ? <FileText className="h-4 w-4 shrink-0 text-muted" /> : <Type className="h-4 w-4 shrink-0 text-muted" />}
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold">{d.title}</span>
                  <span className="text-xs text-muted">
                    {d.pages} {d.pages === 1 ? 'page' : 'pages'} · {sets.filter((s) => s.docId === d.id).length} practice sets
                  </span>
                </span>
              </button>
              <button className="mr-2 cursor-pointer rounded-md p-2 text-muted hover:text-bad" onClick={() => void remove(d)} aria-label={`Delete ${d.title}`}>
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {sets.length > 0 && (
        <>
          <h2 className="mb-2 mt-10 font-head text-lg font-bold">Practice sets</h2>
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
        </>
      )}
    </div>
  )
}

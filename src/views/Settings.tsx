import { useRef, useState, type ReactNode } from 'react'
import { Check, Download, ExternalLink, Eye, EyeOff, Trash2, Upload } from 'lucide-react'
import { Button, Notice, PageTitle } from '../components/ui'
import { FONT_PAIRS } from '../lib/fonts'
import { errMsg, PROVIDERS, testConnection } from '../lib/ai'
import { allNotes, saveNote } from '../lib/notes'
import { clear } from '../lib/storage'
import { useApp } from '../store/AppContext'
import type { AppState, Prefs, ProviderId, ThemeId } from '../types'

const field = 'w-full rounded-md border border-line bg-transparent px-3 py-2 text-sm outline-none transition-colors focus:border-ink'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-8 first:border-t-0 first:pt-0">
      <h2 className="mb-4 font-head text-xl font-bold">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

function Choice<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T
  options: { id: T; label: string }[]
  onChange: (v: T) => void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <Button key={o.id} variant={value === o.id ? 'primary' : 'outline'} onClick={() => onChange(o.id)}>
          {o.label}
        </Button>
      ))}
    </div>
  )
}

const SWATCH: Record<ThemeId, { label: string; bg: string; fg: string; line: string }> = {
  paper: { label: 'Paper', bg: '#ffffff', fg: '#37352f', line: '#e9e9e7' },
  sepia: { label: 'Sepia', bg: '#f4ecd8', fg: '#433422', line: '#dccfb2' },
  latte: { label: 'Latte', bg: '#eff1f5', fg: '#4c4f69', line: '#ccd0da' },
  night: { label: 'Night', bg: '#191919', fg: '#e6e6e4', line: '#2f2f2f' },
  mocha: { label: 'Mocha', bg: '#1e1e2e', fg: '#cdd6f4', line: '#313244' },
  nord: { label: 'Nord', bg: '#2e3440', fg: '#e5e9f0', line: '#434c5e' },
}

const THEME_GROUPS: { label: string; ids: ThemeId[] }[] = [
  { label: 'Light', ids: ['paper', 'sepia', 'latte'] },
  { label: 'Dark', ids: ['night', 'mocha', 'nord'] },
]

export function Settings() {
  const { state, setAi, setPrefs, update, replaceAll } = useApp()
  const { ai, prefs } = state
  const [showKey, setShowKey] = useState(false)
  const [test, setTest] = useState<{ kind: 'idle' | 'busy' | 'ok' | 'error'; message?: string }>({ kind: 'idle' })
  const [importError, setImportError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const provider = PROVIDERS[ai.provider]

  const chooseProvider = (id: ProviderId) => {
    setAi({ ...ai, provider: id, model: '' })
    setTest({ kind: 'idle' })
  }

  const runTest = async () => {
    setTest({ kind: 'busy' })
    try {
      await testConnection(ai)
      setTest({ kind: 'ok' })
    } catch (e) {
      setTest({ kind: 'error', message: errMsg(e) })
    }
  }

  const exportData = async () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { ai: _ai, ...data } = state
    const notes = await allNotes()
    const blob = new Blob([JSON.stringify({ ...data, notes }, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `reel-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    update((st) => ({ ...st, lastBackup: Date.now() }))
  }

  const importData = async (file: File) => {
    setImportError('')
    try {
      const data = JSON.parse(await file.text()) as Partial<AppState> & { notes?: Record<string, string> }
      if (!data || typeof data.subjects !== 'object' || !data.streak) throw new Error('This does not look like a Reel backup.')
      const { notes, ...rest } = data
      replaceAll({ ...state, ...rest, prefs: { ...state.prefs, ...(rest.prefs ?? {}) }, ai: state.ai } as AppState)
      if (notes) await Promise.all(Object.entries(notes).map(([id, text]) => saveNote(id, text)))
    } catch (e) {
      setImportError(errMsg(e))
    }
  }

  const erase = async () => {
    if (!confirm('Erase all progress, notes and settings on this device? This cannot be undone.')) return
    await clear()
    try {
      localStorage.clear()
    } catch {
      /* ignore */
    }
    location.hash = ''
    location.reload()
  }

  const num = (key: keyof Prefs, options: number[], suffix = '') => (
    <select className={field} value={prefs[key] as number} onChange={(e) => setPrefs({ [key]: Number(e.target.value) })}>
      {options.map((n) => (
        <option key={n} value={n} className="bg-paper">
          {n === 0 ? 'Off' : `${n}${suffix}`}
        </option>
      ))}
    </select>
  )

  return (
    <>
      <PageTitle>Settings</PageTitle>

      <Section title="Appearance">
        <div>
          <div className="mb-2 text-sm text-muted">Theme</div>
          <div className="space-y-3">
            {THEME_GROUPS.map((g) => (
              <div key={g.label}>
                <div className="mb-1.5 text-xs text-muted">{g.label}</div>
                <div className="flex flex-wrap gap-3">
                  {g.ids.map((id) => {
                    const s = SWATCH[id]
                    return (
                      <button
                        key={id}
                        onClick={() => setPrefs({ theme: id })}
                        className={`w-28 cursor-pointer rounded-md border p-2 text-left transition-all duration-150 ${prefs.theme === id ? 'border-ink' : 'border-line hover:border-muted'}`}
                      >
                        <div className="rounded px-2 py-3 text-xs" style={{ background: s.bg, color: s.fg, border: `1px solid ${s.line}` }}>
                          Aa Sample
                        </div>
                        <div className="mt-2 flex items-center gap-1.5 text-sm">
                          {prefs.theme === id && <Check className="h-3.5 w-3.5" />}
                          {s.label}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 text-sm text-muted">Font</div>
          <div className="grid gap-2 sm:grid-cols-2">
            {FONT_PAIRS.map((f) => (
              <button
                key={f.id}
                onClick={() => setPrefs({ font: f.id })}
                className={`cursor-pointer rounded-md border p-3 text-left transition-colors duration-150 ${prefs.font === f.id ? 'border-ink bg-hover' : 'border-line hover:bg-hover'}`}
              >
                <div className="text-lg font-bold leading-tight" style={{ fontFamily: f.head }}>
                  {f.label}
                </div>
                <div className="mt-1 text-sm" style={{ fontFamily: f.body }}>
                  The quick brown fox jumps over the lazy dog.
                </div>
                <div className="mt-1 text-xs text-muted">{f.note}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <div className="mb-2 text-sm text-muted">Text size</div>
            <Choice
              value={prefs.textSize}
              options={[
                { id: 'sm', label: 'Small' },
                { id: 'md', label: 'Medium' },
                { id: 'lg', label: 'Large' },
              ]}
              onChange={(v) => setPrefs({ textSize: v })}
            />
          </div>
          <div>
            <div className="mb-2 text-sm text-muted">Reading width</div>
            <Choice
              value={prefs.width}
              options={[
                { id: 'narrow', label: 'Narrow' },
                { id: 'wide', label: 'Wide' },
              ]}
              onChange={(v) => setPrefs({ width: v })}
            />
          </div>
        </div>
      </Section>

      <Section title="Study">
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-sm">
            <span className="mb-1 block text-muted">Focus session</span>
            {num('focusMin', [15, 20, 25, 30, 45, 50], ' min')}
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-muted">Break</span>
            {num('breakMin', [3, 5, 10, 15], ' min')}
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-muted">Daily goal</span>
            {num('dailyGoal', [0, 1, 2, 3, 4, 5], ' topics')}
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block text-muted">To pass a topic quiz</span>
            <select className={field} value={prefs.passMark} onChange={(e) => setPrefs({ passMark: Number(e.target.value) })}>
              <option value={0.6} className="bg-paper">Gentle: 3 of 5 right</option>
              <option value={0.7} className="bg-paper">Standard: 4 of 5 right</option>
              <option value={1} className="bg-paper">Strict: all 5 right</option>
            </select>
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-muted">Level up every</span>
            <select className={field} value={prefs.xpPerLevel} onChange={(e) => setPrefs({ xpPerLevel: Number(e.target.value) })}>
              <option value={50} className="bg-paper">50 XP: fast (about 1 to 2 topics)</option>
              <option value={100} className="bg-paper">100 XP: standard (about 3 topics)</option>
              <option value={150} className="bg-paper">150 XP: slow (about 4 topics)</option>
            </select>
          </label>
        </div>
        <p className="text-sm text-muted">
          Topics you already passed stay passed if you change these. A topic quiz asks 5 questions. The timer is the small button near the bottom of the screen. A finished focus session counts toward your focused minutes for today.
        </p>
        <label className="block text-sm">
          <span className="mb-1 block text-muted">Name</span>
          <input
            className={`${field} max-w-xs`}
            value={state.profile?.name ?? ''}
            onChange={(e) => update((s) => ({ ...s, profile: { name: e.target.value, createdAt: s.profile?.createdAt ?? Date.now() } }))}
          />
        </label>
      </Section>

      <Section title="AI tutor (optional)">
        <p className="text-sm leading-relaxed">
          Reel works fully without AI. Every lesson, quiz and flashcard is written in advance and stored in the app. The tutor is an extra: a chat on each topic where you can ask your own questions.
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-md bg-callout p-4 text-sm">
            <div className="mb-2 font-head font-bold">Advantages</div>
            <ul className="list-disc space-y-1 pl-5">
              <li>Answers your specific question, not a general one.</li>
              <li>Explains a lesson again in a different way.</li>
              <li>Patient, and available at any hour.</li>
              <li>You choose the provider, and you can use a local model.</li>
            </ul>
          </div>
          <div className="rounded-md bg-callout p-4 text-sm">
            <div className="mb-2 font-head font-bold">Drawbacks</div>
            <ul className="list-disc space-y-1 pl-5">
              <li>Your questions and the lesson text are sent to the provider you pick. Local models are the exception.</li>
              <li>It can be confidently wrong. Check anything that matters.</li>
              <li>Most providers charge per use, and you must keep your key safe.</li>
              <li>It needs an internet connection, except for local models.</li>
            </ul>
          </div>
        </div>

        {!ai.enabled ? (
          <Button variant="primary" onClick={() => setAi({ ...ai, enabled: true, promptDismissed: true })}>
            Turn on the AI tutor
          </Button>
        ) : (
          <div className="animate-fade-in space-y-5">
            <div>
              <div className="mb-2 text-sm text-muted">1. Choose a provider</div>
              <div className="space-y-2">
                {(['gemini', ...(ai.provider !== 'gemini' ? [ai.provider] : [])] as ProviderId[]).map((id) => {
                  const p = PROVIDERS[id]
                  const on = ai.provider === id
                  return (
                    <div key={id} className={`rounded-md border p-3 transition-colors duration-150 ${on ? 'border-ink' : 'border-line'}`}>
                      <button className="flex w-full cursor-pointer items-center gap-2 text-left" onClick={() => chooseProvider(id)}>
                        <span className={`h-3.5 w-3.5 rounded-full border-2 ${on ? 'border-ink bg-ink' : 'border-muted'}`} />
                        <span className="flex-1 font-head font-bold">
                          {p.label}
                          {id === 'gemini' && <span className="ml-2 text-xs font-normal text-muted">Recommended: easiest to start</span>}
                        </span>
                        <span className={`rounded-full px-2 py-0.5 text-xs ${p.cost === 'Paid' ? 'bg-hover' : 'bg-good/15 text-good'}`}>{p.cost}</span>
                      </button>
                      {on && (
                        <div className="mt-2 animate-fade-in space-y-1 pl-6 text-sm text-muted">
                          <p>{p.costNote}</p>
                          <p>{p.privacyNote}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
              <p className="mt-2 text-xs text-muted">Pricing and free tiers change. Check the provider's page before you add a payment method.</p>
            </div>

            {provider.needsKey && (
              <div className="space-y-2">
                <div className="text-sm text-muted">2. Get a key and paste it here</div>
                <a
                  href={provider.keyUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-sm underline underline-offset-2"
                >
                  {provider.keyLinkLabel} <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <div className="flex gap-2">
                  <input
                    className={field}
                    type={showKey ? 'text' : 'password'}
                    autoComplete="off"
                    spellCheck={false}
                    value={ai.apiKey}
                    onChange={(e) => {
                      setAi({ ...ai, apiKey: e.target.value })
                      setTest({ kind: 'idle' })
                    }}
                    placeholder="Paste your key"
                    aria-label="API key"
                  />
                  <Button onClick={() => setShowKey((s) => !s)} aria-label={showKey ? 'Hide key' : 'Show key'}>
                    {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="text-sm text-muted">
                  Your key stays in this browser and is sent only to the provider. Anyone who can open this browser profile could read it, so use a key with a low spending limit and never reuse one from elsewhere.
                </p>
              </div>
            )}

            <details className="rounded-md border border-line p-3 text-sm">
              <summary className="cursor-pointer font-bold">Advanced</summary>
              <div className="mt-3 space-y-4">
                <div>
                  <div className="mb-1 text-muted">Use a different provider</div>
                  <div className="flex flex-wrap gap-2">
                    {(['gemini', 'anthropic', 'openai', 'ollama'] as ProviderId[]).map((id) => (
                      <button
                        key={id}
                        className={`cursor-pointer rounded-md border px-3 py-1.5 transition-colors ${ai.provider === id ? 'border-ink font-bold' : 'border-line hover:bg-hover'}`}
                        onClick={() => chooseProvider(id)}
                      >
                        {id === 'ollama' ? 'Ollama (on your computer)' : PROVIDERS[id].label}
                      </button>
                    ))}
                  </div>
                  {ai.provider === 'ollama' && (
                    <div className="mt-3 space-y-2 text-muted">
                      <p>{PROVIDERS.ollama.costNote}</p>
                      <p>{PROVIDERS.ollama.privacyNote}</p>
                      <a href={PROVIDERS.ollama.keyUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 text-ink underline underline-offset-2">
                        {PROVIDERS.ollama.keyLinkLabel} <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <label className="block">
                        <span className="mb-1 block">Ollama address</span>
                        <input className={field} value={ai.baseUrl} onChange={(e) => setAi({ ...ai, baseUrl: e.target.value })} />
                      </label>
                    </div>
                  )}
                </div>
                <label className="block">
                  <span className="mb-1 block text-muted">Model name (leave empty to use the recommended one)</span>
                  <input
                    className={field}
                    value={ai.model}
                    placeholder={provider.defaultModel}
                    onChange={(e) => setAi({ ...ai, model: e.target.value })}
                  />
                </label>
              </div>
            </details>

            <div className="flex flex-wrap items-center gap-3">
              <Button onClick={() => void runTest()} disabled={test.kind === 'busy' || (provider.needsKey && !ai.apiKey.trim())}>
                {test.kind === 'busy' ? 'Testing…' : provider.needsKey ? '3. Test it' : 'Test connection'}
              </Button>
              {test.kind === 'ok' && (
                <span className="flex animate-fade-in items-center gap-1.5 text-sm text-good">
                  <Check className="h-4 w-4" /> Connected
                </span>
              )}
              <Button variant="ghost" onClick={() => setAi({ ...ai, enabled: false })}>
                Turn off
              </Button>
              {ai.apiKey && (
                <Button variant="ghost" onClick={() => setAi({ ...ai, apiKey: '' })}>
                  Forget my key
                </Button>
              )}
            </div>
            {test.kind === 'error' && <Notice>{test.message}</Notice>}
          </div>
        )}
      </Section>

      <Section title="Your data">
        <p className="text-sm text-muted">Everything lives in this browser, and clearing the site's data would delete it. A backup file includes your progress, flashcard schedule and notes, but never your AI key or the files in your library.</p>
        <p className="text-sm">{state.lastBackup ? `Last backup: ${new Date(state.lastBackup).toLocaleDateString()}` : 'You have not made a backup yet.'}</p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => void exportData()}>
            <Download className="h-4 w-4" /> Export backup
          </Button>
          <Button onClick={() => fileRef.current?.click()}>
            <Upload className="h-4 w-4" /> Import backup
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void importData(f)
              e.target.value = ''
            }}
          />
          <Button variant="ghost" onClick={() => void erase()} className="text-bad">
            <Trash2 className="h-4 w-4" /> Erase everything
          </Button>
        </div>
        {importError && <Notice>{importError}</Notice>}
      </Section>
    </>
  )
}

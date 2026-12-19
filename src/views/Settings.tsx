import { useRef, useState, type ReactNode } from 'react'
import { Check, Cloud, Download, Eye, EyeOff, LogOut, RefreshCw, Trash2, Upload } from 'lucide-react'
import { Button, Notice, PageTitle } from '../components/ui'
import { errMsg, PROVIDERS, testConnection } from '../lib/ai'
import { clear } from '../lib/storage'
import { useApp } from '../store/AppContext'
import type { AppState, ProviderId } from '../types'

const field = 'w-full rounded-md border border-line bg-transparent px-3 py-2 text-sm outline-none transition-colors focus:border-ink'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-8 first:border-t-0 first:pt-0">
      <h2 className="mb-4 text-xl font-bold">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

export function Settings() {
  const { state, setAi, update, replaceAll, sync } = useApp()
  const [show, setShow] = useState(false)
  const [test, setTest] = useState<{ kind: 'idle' | 'busy' | 'ok' | 'error'; message?: string }>({ kind: 'idle' })
  const [importError, setImportError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const { ai } = state
  const provider = PROVIDERS[ai.provider]

  const changeProvider = (id: ProviderId) => setAi({ ...ai, provider: id, model: PROVIDERS[id].defaultModel })

  const runTest = async () => {
    setTest({ kind: 'busy' })
    try {
      await testConnection(ai)
      setTest({ kind: 'ok' })
    } catch (e) {
      setTest({ kind: 'error', message: errMsg(e) })
    }
  }

  const exportData = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { ai: _ai, ...data } = state
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `lumen-progress-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const importData = async (file: File) => {
    setImportError('')
    try {
      const data = JSON.parse(await file.text()) as Partial<AppState>
      if (!data || typeof data.subjects !== 'object' || !data.streak) throw new Error('This does not look like a Lumen backup.')
      replaceAll({ ...state, ...data, ai: state.ai } as AppState)
    } catch (e) {
      setImportError(errMsg(e))
    }
  }

  const erase = async () => {
    if (!confirm('Erase all progress, lessons and settings on this device? This cannot be undone.')) return
    await clear()
    sync.signOut()
    location.hash = ''
    location.reload()
  }

  return (
    <>
      <PageTitle>Settings</PageTitle>

      <Section title="AI model">
        <p className="text-sm text-muted">
          Lessons, quizzes, grading and the tutor use your own API key. It is saved only in this browser and sent only to the provider you pick.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block text-muted">Provider</span>
            <select className={field} value={ai.provider} onChange={(e) => changeProvider(e.target.value as ProviderId)}>
              {Object.entries(PROVIDERS).map(([id, p]) => (
                <option key={id} value={id} className="bg-paper">
                  {p.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-muted">Model</span>
            <input className={field} list="models" value={ai.model} onChange={(e) => setAi({ ...ai, model: e.target.value })} />
            <datalist id="models">
              {provider.models.map((m) => (
                <option key={m} value={m} />
              ))}
            </datalist>
          </label>
        </div>
        <label className="block text-sm">
          <span className="mb-1 block text-muted">API key (from {provider.keyHint})</span>
          <div className="flex gap-2">
            <input
              className={field}
              type={show ? 'text' : 'password'}
              autoComplete="off"
              spellCheck={false}
              value={ai.apiKey}
              onChange={(e) => {
                setAi({ ...ai, apiKey: e.target.value })
                setTest({ kind: 'idle' })
              }}
              placeholder="Paste your key"
            />
            <Button onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide key' : 'Show key'}>
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
        </label>
        <div className="flex items-center gap-3">
          <Button onClick={() => void runTest()} disabled={!ai.apiKey.trim() || test.kind === 'busy'}>
            {test.kind === 'busy' ? 'Testing…' : 'Test connection'}
          </Button>
          {test.kind === 'ok' && (
            <span className="flex items-center gap-1.5 text-sm text-good animate-fade-in">
              <Check className="h-4 w-4" /> Connected
            </span>
          )}
        </div>
        {test.kind === 'error' && <Notice>{test.message}</Notice>}
      </Section>

      <Section title="Profile and appearance">
        <label className="block text-sm">
          <span className="mb-1 block text-muted">Name</span>
          <input
            className={`${field} max-w-xs`}
            value={state.profile?.name ?? ''}
            onChange={(e) => update((s) => ({ ...s, profile: { name: e.target.value, createdAt: s.profile?.createdAt ?? Date.now() } }))}
          />
        </label>
        <div className="flex gap-2">
          {(['light', 'dark'] as const).map((t) => (
            <Button key={t} variant={state.theme === t ? 'primary' : 'outline'} onClick={() => update((s) => ({ ...s, theme: t }))}>
              {t === 'light' ? 'Light' : 'Dark'}
            </Button>
          ))}
        </div>
      </Section>

      <Section title="Sync across devices">
        <p className="text-sm text-muted">
          Progress is stored on this device by default. Sign in to keep your progress, levels and streak in step between devices. Your API key and lesson text are never uploaded.
        </p>
        {!sync.configured ? (
          <Notice>
            Cloud sync is off because no sync server is configured. Set <code className="font-mono text-xs">VITE_SYNC_API_URL</code> in your <code className="font-mono text-xs">.env</code> to enable Discord sign-in.
          </Notice>
        ) : sync.user ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <Cloud className="h-4 w-4 text-muted" />
              Signed in with Discord as <strong>{sync.user}</strong>
            </div>
            <div className="text-sm text-muted">
              {sync.status.kind === 'syncing' && 'Syncing…'}
              {sync.status.kind === 'ok' && `Last synced ${new Date(sync.status.at).toLocaleTimeString()}`}
              {sync.status.kind === 'error' && sync.status.message}
            </div>
            <div className="flex gap-2">
              <Button onClick={sync.syncNow}>
                <RefreshCw className="h-4 w-4" /> Sync now
              </Button>
              <Button variant="ghost" onClick={sync.signOut}>
                <LogOut className="h-4 w-4" /> Sign out
              </Button>
            </div>
          </div>
        ) : (
          <Button variant="primary" onClick={sync.signIn}>
            <Cloud className="h-4 w-4" /> Sign in with Discord
          </Button>
        )}
      </Section>

      <Section title="Your data">
        <div className="flex flex-wrap gap-2">
          <Button onClick={exportData}>
            <Download className="h-4 w-4" /> Export progress
          </Button>
          <Button onClick={() => fileRef.current?.click()}>
            <Upload className="h-4 w-4" /> Import progress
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

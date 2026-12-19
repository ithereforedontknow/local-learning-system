import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { PROVIDERS } from '../lib/ai'
import { discordAdapter, mergeData, UnauthorizedError } from '../lib/sync'
import { get, set } from '../lib/storage'
import type { AISettings, AppState, SyncData, View } from '../types'

export type SyncStatus =
  | { kind: 'idle' }
  | { kind: 'syncing' }
  | { kind: 'ok'; at: number }
  | { kind: 'error'; message: string }

interface AppCtx {
  state: AppState
  ready: boolean
  view: View
  go: (v: View) => void
  /** Change synced progress or profile data. Stamps updatedAt. */
  update: (fn: (s: AppState) => AppState) => void
  /** Change device-only AI settings. Never synced. */
  setAi: (ai: AISettings) => void
  replaceAll: (s: AppState) => void
  sync: {
    configured: boolean
    user: string | null
    status: SyncStatus
    signIn: () => void
    signOut: () => void
    syncNow: () => void
  }
}

const adapter = discordAdapter

function initialState(): AppState {
  const dark = typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches
  return {
    profile: null,
    theme: dark ? 'dark' : 'light',
    ai: { provider: 'anthropic', model: PROVIDERS.anthropic.defaultModel, apiKey: '' },
    subjects: {},
    streak: { count: 0, lastDay: '' },
    updatedAt: 0,
  }
}

function toSync(s: AppState): SyncData {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { ai, ...rest } = s
  return rest
}

/* ---------- hash routing, so the back button works ---------- */

function parseHash(): View {
  const p = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent)
  if (p[0] === 'subject' && p[1]) return { name: 'subject', id: p[1] }
  if (p[0] === 'topic' && p[1] && p[2]) return { name: 'topic', subjectId: p[1], topicId: p[2] }
  if (p[0] === 'placement' && p[1]) return { name: 'placement', subjectId: p[1] }
  if (p[0] === 'settings') return { name: 'settings' }
  return { name: 'home' }
}

function toHash(v: View): string {
  const e = encodeURIComponent
  switch (v.name) {
    case 'subject':
      return `#/subject/${e(v.id)}`
    case 'topic':
      return `#/topic/${e(v.subjectId)}/${e(v.topicId)}`
    case 'placement':
      return `#/placement/${e(v.subjectId)}`
    case 'settings':
      return '#/settings'
    default:
      return '#/'
  }
}

const Ctx = createContext<AppCtx | null>(null)

export function useApp(): AppCtx {
  const c = useContext(Ctx)
  if (!c) throw new Error('useApp must be used inside AppProvider')
  return c
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState)
  const [ready, setReady] = useState(false)
  const [view, setView] = useState<View>(parseHash)
  const [user, setUser] = useState<string | null>(() => adapter.session()?.user ?? null)
  const [status, setStatus] = useState<SyncStatus>({ kind: 'idle' })

  const stateRef = useRef(state)
  const lastPushed = useRef(0)
  const lastSync = useRef(0)

  useEffect(() => {
    stateRef.current = state
  }, [state])

  /* load */
  useEffect(() => {
    let alive = true
    get<AppState>('state')
      .catch(() => undefined)
      .then((saved) => {
        if (!alive) return
        if (saved) {
          const base = initialState()
          setState({ ...base, ...saved, ai: { ...base.ai, ...saved.ai } })
        }
        setReady(true)
      })
    return () => {
      alive = false
    }
  }, [])

  /* persist locally (debounced) */
  useEffect(() => {
    if (!ready) return
    const t = setTimeout(() => void set('state', state).catch(() => undefined), 250)
    return () => clearTimeout(t)
  }, [state, ready])

  /* theme */
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark')
  }, [state.theme])

  /* routing */
  useEffect(() => {
    const onHash = () => setView(parseHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = useCallback((v: View) => {
    const h = toHash(v)
    if (location.hash === h) setView(v)
    else location.hash = h
  }, [])

  const update = useCallback((fn: (s: AppState) => AppState) => {
    setState((s) => ({ ...fn(s), updatedAt: Date.now() }))
  }, [])

  const setAi = useCallback((ai: AISettings) => setState((s) => ({ ...s, ai })), [])
  const replaceAll = useCallback((s: AppState) => setState({ ...s, updatedAt: Date.now() }), [])

  /* ---------- sync ---------- */

  const onSyncError = useCallback((e: unknown) => {
    if (e instanceof UnauthorizedError) {
      adapter.signOut()
      setUser(null)
    }
    setStatus({ kind: 'error', message: e instanceof Error ? e.message : String(e) })
  }, [])

  const syncNow = useCallback(async () => {
    if (!adapter.session()) return
    setStatus({ kind: 'syncing' })
    try {
      const local = toSync(stateRef.current)
      const remote = await adapter.pull()
      const merged = remote ? mergeData(local, remote) : local
      lastPushed.current = merged.updatedAt
      setState((s) => ({ ...s, ...merged, updatedAt: Math.max(s.updatedAt, merged.updatedAt) }))
      await adapter.push(merged)
      lastSync.current = Date.now()
      setStatus({ kind: 'ok', at: lastSync.current })
    } catch (e) {
      onSyncError(e)
    }
  }, [onSyncError])

  // pull + merge on startup / after sign-in
  useEffect(() => {
    if (ready && user) void syncNow()
  }, [ready, user, syncNow])

  // pull again when the tab regains focus (throttled)
  useEffect(() => {
    if (!user) return
    const onFocus = () => {
      if (Date.now() - lastSync.current > 30_000) void syncNow()
    }
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [user, syncNow])

  // push local edits shortly after they happen
  useEffect(() => {
    if (!ready || !user || state.updatedAt <= lastPushed.current) return
    const t = setTimeout(async () => {
      try {
        const data = toSync(stateRef.current)
        await adapter.push(data)
        lastPushed.current = data.updatedAt
        lastSync.current = Date.now()
        setStatus({ kind: 'ok', at: lastSync.current })
      } catch (e) {
        onSyncError(e)
      }
    }, 1500)
    return () => clearTimeout(t)
  }, [state.updatedAt, ready, user, onSyncError])

  const value: AppCtx = {
    state,
    ready,
    view,
    go,
    update,
    setAi,
    replaceAll,
    sync: {
      configured: adapter.configured,
      user,
      status,
      signIn: () => adapter.signIn(),
      signOut: () => {
        adapter.signOut()
        setUser(null)
        setStatus({ kind: 'idle' })
      },
      syncNow: () => void syncNow(),
    },
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { PROVIDERS } from '../lib/ai'
import { applyFont } from '../lib/fonts'
import { dayKey } from '../lib/progress'
import { get, set } from '../lib/storage'
import type { AISettings, AppState, Prefs, View } from '../types'

interface AppCtx {
  state: AppState
  ready: boolean
  view: View
  go: (v: View) => void
  /** Change progress or profile data. Stamps updatedAt. */
  update: (fn: (s: AppState) => AppState) => void
  setPrefs: (p: Partial<Prefs>) => void
  /** Change AI settings. */
  setAi: (ai: AISettings) => void
  replaceAll: (s: AppState) => void
}

export function defaultAi(): AISettings {
  return {
    enabled: false,
    promptDismissed: false,
    provider: 'gemini',
    // empty means "use the app's built-in default", so model names can be updated in code
    model: '',
    apiKey: '',
    baseUrl: 'http://localhost:11434',
  }
}

function initialState(): AppState {
  const dark = typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches
  return {
    profile: null,
    prefs: {
      theme: dark ? 'night' : 'paper',
      font: 'karla',
      textSize: 'md',
      width: 'narrow',
      focusMin: 25,
      breakMin: 5,
      dailyGoal: 2,
      passMark: 0.7,
      xpPerLevel: 100,
    },
    ai: defaultAi(),
    subjects: {},
    streak: { count: 0, lastDay: '' },
    cards: {},
    mistakes: {},
    daily: { day: dayKey(), topics: 0, minutes: 0 },
    lastBackup: 0,
    hints: {},
    updatedAt: 0,
  }
}

/** Merge whatever was saved by an older version over the defaults. */
function hydrate(saved: Partial<AppState> & { theme?: string }): AppState {
  const base = initialState()
  const prefs = { ...base.prefs, ...(saved.prefs ?? {}) }
  if (!saved.prefs && saved.theme) prefs.theme = saved.theme === 'dark' ? 'night' : 'paper'
  if (prefs.font !== 'karla' && prefs.font !== 'serif' && prefs.font !== 'atkinson') prefs.font = 'karla'
  const ai = { ...base.ai, ...(saved.ai ?? {}) }
  if (ai.model === PROVIDERS[ai.provider]?.defaultModel) ai.model = ''
  return {
    ...base,
    profile: saved.profile ?? null,
    subjects: saved.subjects ?? {},
    streak: saved.streak ?? base.streak,
    cards: saved.cards ?? {},
    mistakes: saved.mistakes ?? {},
    daily: saved.daily ?? base.daily,
    lastBackup: saved.lastBackup ?? 0,
    hints: saved.hints ?? {},
    updatedAt: saved.updatedAt ?? 0,
    prefs,
    ai,
  }
}

/* ---------- hash routing, so the back button works ---------- */

function parseHash(): View {
  const p = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent)
  if (p[0] === 'subject' && p[1]) return { name: 'subject', id: p[1] }
  if (p[0] === 'topic' && p[1] && p[2]) return { name: 'topic', subjectId: p[1], topicId: p[2] }
  if (p[0] === 'placement' && p[1]) return { name: 'placement', subjectId: p[1] }
  if (p[0] === 'review') return { name: 'review' }
  if (p[0] === 'notes') return { name: 'notes' }
  if (p[0] === 'mistakes') return { name: 'mistakes' }
  if (p[0] === 'today') return { name: 'today' }
  if (p[0] === 'library' && p[1] === 'doc' && p[2]) return { name: 'doc', id: p[2] }
  if (p[0] === 'library' && p[1] === 'set' && p[2]) return { name: 'set', id: p[2] }
  if (p[0] === 'library') return { name: 'library' }
  if (p[0] === 'search') return { name: 'search' }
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
    case 'review':
      return '#/review'
    case 'notes':
      return '#/notes'
    case 'mistakes':
      return '#/mistakes'
    case 'today':
      return '#/today'
    case 'search':
      return '#/search'
    case 'library':
      return '#/library'
    case 'doc':
      return `#/library/doc/${e(v.id)}`
    case 'set':
      return `#/library/set/${e(v.id)}`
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

  /* load */
  useEffect(() => {
    let alive = true
    get<Partial<AppState>>('state')
      .catch(() => undefined)
      .then((saved) => {
        if (!alive) return
        if (saved) setState(hydrate(saved))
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

  /* ask the browser not to clear our data when it is short on space (it may say no) */
  const hasProfile = !!state.profile
  useEffect(() => {
    if (ready && hasProfile) void navigator.storage?.persist?.().catch(() => undefined)
  }, [ready, hasProfile])

  /* appearance */
  const { theme, font, textSize } = state.prefs
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.dataset.size = textSize
    applyFont(font)
  }, [theme, font, textSize])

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

  const setPrefs = useCallback((p: Partial<Prefs>) => {
    setState((s) => ({ ...s, prefs: { ...s.prefs, ...p }, updatedAt: Date.now() }))
  }, [])

  const setAi = useCallback((ai: AISettings) => setState((s) => ({ ...s, ai })), [])
  const replaceAll = useCallback((s: AppState) => setState({ ...s, updatedAt: Date.now() }), [])

  const value: AppCtx = {
    state,
    ready,
    view,
    go,
    update,
    setPrefs,
    setAi,
    replaceAll,
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

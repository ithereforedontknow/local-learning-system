import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { addMinutes } from '../lib/progress'
import { useApp } from './AppContext'

type Mode = 'idle' | 'focus' | 'break'

interface Saved {
  mode: Mode
  endsAt: number | null
  left: number | null
}

interface FocusCtx {
  mode: Mode
  running: boolean
  /** Milliseconds left in the current session (or the full length when idle). */
  msLeft: number
  start: () => void
  pause: () => void
  resume: () => void
  reset: () => void
  skip: () => void
  /** Hides the sidebar so only the lesson is on screen. */
  focusMode: boolean
  setFocusMode: (v: boolean) => void
}

const KEY = 'lumen.timer'
const Ctx = createContext<FocusCtx | null>(null)

export function useFocus(): FocusCtx {
  const c = useContext(Ctx)
  if (!c) throw new Error('useFocus must be used inside FocusProvider')
  return c
}

function load(): Saved {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Saved | null
    // A timer that ran out while the app was closed is simply dropped.
    if (s && (s.endsAt === null || s.endsAt > Date.now())) return s
  } catch {
    /* ignore */
  }
  return { mode: 'idle', endsAt: null, left: null }
}

function beep() {
  try {
    const ctx = new AudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.frequency.value = 660
    osc.connect(gain)
    gain.connect(ctx.destination)
    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.7)
    osc.start()
    osc.stop(ctx.currentTime + 0.75)
  } catch {
    /* sound is optional */
  }
}

function fmt(ms: number) {
  const s = Math.ceil(ms / 1000)
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

export function FocusProvider({ children }: { children: ReactNode }) {
  const { state, update } = useApp()
  const { focusMin, breakMin } = state.prefs
  const initial = useRef(load()).current

  const [mode, setMode] = useState<Mode>(initial.mode)
  const [endsAt, setEndsAt] = useState<number | null>(initial.endsAt)
  const [left, setLeft] = useState<number | null>(initial.left)
  const [now, setNow] = useState(() => Date.now())
  const [focusMode, setFocusMode] = useState(false)

  const modeRef = useRef(mode)
  const minsRef = useRef({ focusMin, breakMin })
  useEffect(() => {
    modeRef.current = mode
    minsRef.current = { focusMin, breakMin }
  }, [mode, focusMin, breakMin])

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ mode, endsAt, left } satisfies Saved))
    } catch {
      /* ignore */
    }
  }, [mode, endsAt, left])

  const finish = useCallback(() => {
    beep()
    if (modeRef.current === 'focus') {
      const { focusMin: f, breakMin: b } = minsRef.current
      update((s) => addMinutes(s, f))
      setMode('break')
      setEndsAt(Date.now() + b * 60_000)
    } else {
      setMode('idle')
      setEndsAt(null)
    }
    setLeft(null)
  }, [update])

  // tick while a session is running
  useEffect(() => {
    if (endsAt === null) return
    const id = setInterval(() => {
      const n = Date.now()
      setNow(n)
      if (n >= endsAt) finish()
    }, 500)
    return () => clearInterval(id)
  }, [endsAt, finish])

  const running = endsAt !== null
  const full = (mode === 'break' ? breakMin : focusMin) * 60_000
  const msLeft = running ? Math.max(0, endsAt - now) : (left ?? full)

  // show the countdown in the browser tab
  useEffect(() => {
    document.title = mode === 'idle' ? 'Lumen' : `${fmt(msLeft)} ${mode === 'focus' ? 'Focus' : 'Break'} · Lumen`
  }, [mode, msLeft])

  // Escape leaves focus mode
  useEffect(() => {
    if (!focusMode) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setFocusMode(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [focusMode])

  const start = useCallback(() => {
    setMode('focus')
    setNow(Date.now())
    setEndsAt(Date.now() + focusMin * 60_000)
    setLeft(null)
  }, [focusMin])

  const pause = useCallback(() => {
    if (endsAt === null) return
    setLeft(Math.max(0, endsAt - Date.now()))
    setEndsAt(null)
  }, [endsAt])

  const resume = useCallback(() => {
    if (left === null) return
    setNow(Date.now())
    setEndsAt(Date.now() + left)
    setLeft(null)
  }, [left])

  const reset = useCallback(() => {
    setMode('idle')
    setEndsAt(null)
    setLeft(null)
  }, [])

  const skip = useCallback(() => {
    if (mode === 'focus') {
      // skipping a focus session gives no credit and moves on to the break
      setMode('break')
      setNow(Date.now())
      setEndsAt(Date.now() + breakMin * 60_000)
      setLeft(null)
    } else reset()
  }, [mode, breakMin, reset])

  return (
    <Ctx.Provider value={{ mode, running, msLeft, start, pause, resume, reset, skip, focusMode, setFocusMode }}>
      {children}
    </Ctx.Provider>
  )
}

export { fmt as formatTime }

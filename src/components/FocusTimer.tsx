import { useState } from 'react'
import { Maximize2, Minimize2, Pause, Play, RotateCcw, SkipForward, Timer, X } from 'lucide-react'
import { formatTime, useFocus } from '../store/FocusContext'
import { useApp } from '../store/AppContext'
import { Button } from './ui'

/** A small floating Pomodoro timer. It keeps running while you move between pages. */
export function FocusTimer() {
  const { state, go } = useApp()
  const f = useFocus()
  const [open, setOpen] = useState(false)
  const label = f.mode === 'focus' ? 'Focus' : f.mode === 'break' ? 'Break' : 'Ready'

  return (
    <div>
      {open ? (
        <div className="w-64 animate-fade-up rounded-md border border-line bg-paper p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="font-head text-sm font-bold">{label}</span>
            <button className="cursor-pointer rounded p-1 hover:bg-hover" onClick={() => setOpen(false)} aria-label="Close timer">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="my-3 text-center font-head text-5xl font-bold tabular-nums">{formatTime(f.msLeft)}</div>
          <div className="flex flex-wrap justify-center gap-2">
            {f.mode === 'idle' ? (
              <Button variant="primary" onClick={f.start}>
                <Play className="h-4 w-4" /> Start {state.prefs.focusMin} min
              </Button>
            ) : f.running ? (
              <Button onClick={f.pause}>
                <Pause className="h-4 w-4" /> Pause
              </Button>
            ) : (
              <Button variant="primary" onClick={f.resume}>
                <Play className="h-4 w-4" /> Resume
              </Button>
            )}
            {f.mode !== 'idle' && (
              <>
                <Button variant="ghost" onClick={f.skip} aria-label="Skip">
                  <SkipForward className="h-4 w-4" />
                </Button>
                <Button variant="ghost" onClick={f.reset} aria-label="Reset">
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
            <button className="cursor-pointer underline-offset-2 hover:underline" onClick={() => go({ name: 'settings' })}>
              {state.prefs.focusMin}/{state.prefs.breakMin} min, change
            </button>
            <button
              className="inline-flex cursor-pointer items-center gap-1 hover:text-ink"
              onClick={() => f.setFocusMode(!f.focusMode)}
            >
              {f.focusMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              {f.focusMode ? 'Leave focus mode' : 'Focus mode'}
            </button>
          </div>
        </div>
      ) : f.focusMode ? (
        <button
          onClick={() => f.setFocusMode(false)}
          className="flex cursor-pointer items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-2 text-sm shadow-md transition-transform duration-150 hover:-translate-y-0.5"
          aria-label="Leave focus mode"
        >
          <Minimize2 className="h-4 w-4" />
          <span>Leave focus mode</span>
          {f.mode !== 'idle' && <span className="tabular-nums text-muted">{formatTime(f.msLeft)}</span>}
        </button>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="flex cursor-pointer items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-2 text-sm shadow-md transition-transform duration-150 hover:-translate-y-0.5"
          aria-label="Open focus timer"
        >
          <Timer className="h-4 w-4" />
          {f.mode !== 'idle' ? <span className="tabular-nums">{formatTime(f.msLeft)}</span> : <span>Focus</span>}
        </button>
      )}
    </div>
  )
}

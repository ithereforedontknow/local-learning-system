import { useState } from 'react'
import { Sparkles, X } from 'lucide-react'
import { aiReady } from '../lib/ai'
import { useApp } from '../store/AppContext'
import { useTutorTopic } from '../store/TutorContext'
import { FocusTimer } from './FocusTimer'
import { Tutor } from './Tutor'

/**
 * Everything that floats above the page. On a computer the tutor and the focus timer
 * stack in the bottom-right corner. On a phone the timer sits bottom-left, away from
 * the Search button in the dock.
 */
export function Floaters() {
  const { state } = useApp()
  const topic = useTutorTopic()
  const [open, setOpen] = useState(false)
  const showTutor = !!topic && aiReady(state.ai)

  return (
    <>
      <div className="pointer-events-none fixed bottom-[5.25rem] right-4 z-30 flex flex-col items-end gap-3 md:bottom-4">
        {showTutor && open && topic && (
          <div className="pointer-events-auto">
            <Tutor topic={topic} onClose={() => setOpen(false)} />
          </div>
        )}
        {showTutor && (
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close tutor' : 'Ask the tutor'}
            className={`pointer-events-auto flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-ink text-paper shadow-lg transition-transform duration-150 hover:scale-105 ${
              open ? '' : 'animate-float motion-reduce:animate-none'
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
          </button>
        )}
        <div className="pointer-events-auto hidden md:block">
          <FocusTimer />
        </div>
      </div>
      <div className="fixed bottom-[5.25rem] left-4 z-30 md:hidden">
        <FocusTimer />
      </div>
    </>
  )
}

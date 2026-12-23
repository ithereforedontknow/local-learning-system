import { useEffect, useRef, useState } from 'react'
import { Check, Layers, RotateCw } from 'lucide-react'
import { Button, PageTitle, ProgressBar, Spinner } from '../components/ui'
import { loadCard, type LoadedCard } from '../lib/content'
import { inPlan } from '../lib/today'
import { dayKey, dueCardIds, gradeCard, nextDue } from '../lib/progress'
import { useApp } from '../store/AppContext'

const SESSION_SIZE = 20

/**
 * Spaced review. A card you knew comes back after a longer wait; a card you
 * missed comes back tomorrow, and once more at the end of this session.
 */
export function Review() {
  const { state, update, go } = useApp()
  const [queue, setQueue] = useState<LoadedCard[] | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [total, setTotal] = useState(0)
  const [done, setDone] = useState(0)
  const initial = useRef(state)

  useEffect(() => {
    let on = true
    const ids = dueCardIds(initial.current).slice(0, SESSION_SIZE)
    void Promise.all(ids.map(loadCard)).then((cards) => {
      if (!on) return
      const ok = cards.filter((c): c is LoadedCard => c !== null)
      setQueue(ok)
      setTotal(ok.length)
    })
    return () => {
      on = false
    }
  }, [])

  const deck = Object.keys(state.cards).length
  const current = queue?.[0]

  const answer = (knew: boolean) => {
    if (!current || !queue) return
    if (!current.retry) {
      update((s) => gradeCard(s, current.id, knew))
      setDone((n) => n + 1)
    }
    setQueue(knew || current.retry ? queue.slice(1) : [...queue.slice(1), { ...current, retry: true }])
    setRevealed(false)
  }

  if (!queue) {
    return (
      <>
        <PageTitle>Review</PageTitle>
        <Spinner label="Loading your cards" />
      </>
    )
  }

  if (!current) {
    const upcoming = nextDue(state)
    return (
      <>
        <PageTitle sub={deck ? `${deck} cards in your deck` : undefined}>Review</PageTitle>
        <div className="animate-fade-up rounded-md border border-line p-8 text-center">
          <Check className="mx-auto h-8 w-8 text-good" />
          <p className="mt-3 font-head text-xl font-bold">{done > 0 ? `Session complete: ${done} cards reviewed` : deck ? 'Nothing due right now' : 'No cards yet'}</p>
          <p className="mt-2 text-sm text-muted">
            {deck === 0
              ? 'Pass a topic quiz and its flashcards will be added here.'
              : upcoming && upcoming > dayKey()
                ? `Your next card is due on ${upcoming}.`
                : 'Come back tomorrow for more.'}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {Object.keys(state.mistakes).length > 0 && (
              <Button variant="primary" onClick={() => go({ name: 'mistakes' })}>
                Practice {Object.keys(state.mistakes).length} mistakes
              </Button>
            )}
            {inPlan() ? <Button variant="primary" onClick={() => go({ name: 'today' })}>Back to today's plan</Button> : <Button onClick={() => go({ name: 'home' })}>Back home</Button>}
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <PageTitle sub={`${current.subjectName} · ${current.topicTitle}`}>Review</PageTitle>
      <div className="mb-4 flex items-center gap-3 text-sm text-muted">
        <span>
          {Math.min(done + 1, total)} of {total}
        </span>
        <ProgressBar value={(done / Math.max(total, 1)) * 100} className="flex-1" />
      </div>

      <div key={current.id + String(current.retry)} className="animate-fade-up rounded-md border border-line p-8">
        {current.retry && (
          <div className="mb-3 inline-flex items-center gap-1.5 text-xs text-muted">
            <RotateCw className="h-3.5 w-3.5" /> One more try
          </div>
        )}
        <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted">
          <Layers className="h-3.5 w-3.5" /> Question
        </div>
        <p className="mt-2 font-head text-2xl font-bold leading-snug">{current.front}</p>

        {revealed && (
          <div className="mt-6 animate-fade-in border-t border-line pt-5">
            <div className="text-xs uppercase tracking-wide text-muted">Answer</div>
            <p className="mt-2 text-lg leading-relaxed">{current.back}</p>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {!revealed ? (
          <Button variant="primary" onClick={() => setRevealed(true)}>
            Show answer
          </Button>
        ) : (
          <>
            <Button variant="primary" onClick={() => answer(true)}>
              I knew it
            </Button>
            <Button onClick={() => answer(false)}>Not yet</Button>
          </>
        )}
      </div>
      <p className="mt-4 text-xs text-muted">Try to answer in your head before you reveal it. Being honest here is what makes the schedule work.</p>
    </>
  )
}

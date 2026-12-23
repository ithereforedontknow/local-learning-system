import { useMemo, useState } from 'react'
import { Check, ChevronDown, Target } from 'lucide-react'
import { Quiz } from '../components/Quiz'
import { Button, PageTitle } from '../components/ui'
import { shuffle, shuffleMcq } from '../lib/content'
import { mistakeList, recordAnswer } from '../lib/mistakes'
import { getDaily } from '../lib/progress'
import { inPlan } from '../lib/today'
import { useApp } from '../store/AppContext'
import type { Mistake, QuizMcq } from '../types'

const SESSION = 8

/** Questions you got wrong. Answer one right and it leaves the list. */
export function Mistakes() {
  const { state, update, go } = useApp()
  const list = mistakeList(state)
  const [phase, setPhase] = useState<'list' | 'practice' | 'done'>('list')
  const [session, setSession] = useState<{ questions: QuizMcq[]; from: Record<string, Mistake>; before: number }>({ questions: [], from: {}, before: 0 })
  const [open, setOpen] = useState<string | null>(null)

  const start = () => {
    const picked = shuffle(list).slice(0, SESSION)
    setSession({ questions: picked.map((m) => shuffleMcq(m.q)), from: Object.fromEntries(picked.map((m) => [m.q.question, m])), before: list.length })
    setPhase('practice')
  }

  const grouped = useMemo(() => list.slice(0, 60), [list])

  if (phase === 'practice')
    return (
      <>
        <PageTitle sub="Get a question right and it leaves your list.">Practice your mistakes</PageTitle>
        <Quiz
          questions={session.questions}
          onAnswer={(q, ok) => {
            const m = session.from[q.question]
            if (m) update((s) => recordAnswer(s, m.source, m.label, m.q, ok))
          }}
          onDone={() => {
            update((s) => ({ ...s, daily: { ...getDaily(s), mistakes: true } }))
            setPhase('done')
          }}
        />
      </>
    )

  if (phase === 'done') {
    const cleared = Math.max(0, session.before - list.length)
    return (
      <>
        <PageTitle>Mistakes</PageTitle>
        <div className="animate-fade-up rounded-md border border-line p-8 text-center">
          <Check className="mx-auto h-8 w-8 text-good" />
          <p className="mt-3 font-head text-xl font-bold">{cleared > 0 ? `${cleared} cleared` : 'Keep going'}</p>
          <p className="mt-2 text-sm text-muted">{list.length === 0 ? 'Your mistakes list is empty. Nice work.' : `${list.length} left to revisit.`}</p>
          <div className="mt-5 flex justify-center gap-2">
            {list.length > 0 && (
              <Button variant="primary" onClick={start}>
                Practice more
              </Button>
            )}
            {inPlan() ? (
              <Button onClick={() => go({ name: 'today' })}>Back to today's plan</Button>
            ) : (
              <Button onClick={() => setPhase('list')}>Back to the list</Button>
            )}
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <PageTitle sub="Questions you got wrong in quizzes. Answer one right and it leaves the list.">Mistakes</PageTitle>
      {list.length === 0 ? (
        <div className="rounded-md border border-line p-8 text-center">
          <Target className="mx-auto h-8 w-8 text-muted" />
          <p className="mt-3 font-head text-xl font-bold">No mistakes yet</p>
          <p className="mt-2 text-sm text-muted">When you miss a quiz question, it shows up here so you can practice it again.</p>
          <Button className="mt-5" onClick={() => go({ name: 'home' })}>
            Back home
          </Button>
        </div>
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <Button variant="primary" onClick={start}>
              Practice {Math.min(SESSION, list.length)} of {list.length}
            </Button>
          </div>
          <ul className="space-y-2">
            {grouped.map((m) => {
              const key = `${m.source}|${m.q.question}`
              const isOpen = open === key
              return (
                <li key={key} className="rounded-md border border-line [content-visibility:auto] [contain-intrinsic-size:auto_4.5rem]">
                  <button
                    onClick={() => setOpen(isOpen ? null : key)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-start gap-3 p-4 text-left hover:bg-hover"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold leading-snug">{m.q.question}</span>
                      <span className="mt-1 block text-xs text-muted">
                        {m.label}
                        {m.misses > 1 ? ` · missed ${m.misses} times` : ''}
                      </span>
                    </span>
                    <ChevronDown className={`mt-1 h-4 w-4 shrink-0 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="animate-fade-in border-t border-line p-4 text-sm leading-relaxed">
                      <p>
                        <strong>Answer: </strong>
                        {m.q.options[m.q.answer]}
                      </p>
                      <p className="mt-2 text-muted">{m.q.explanation}</p>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
          {list.length > grouped.length && <p className="mt-3 text-xs text-muted">Showing the newest {grouped.length}.</p>}
        </>
      )}
    </>
  )
}

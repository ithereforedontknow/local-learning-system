import { useEffect, useState } from 'react'
import { ArrowLeft, Check, X } from 'lucide-react'
import { Button, Notice, ProgressBar, Spinner, StagePicker } from '../components/ui'
import { getSubject, stageLabel } from '../data/curriculum'
import { errMsg, makePlacement, placeFromAnswers } from '../lib/ai'
import { enroll, setStartStage } from '../lib/progress'
import { useApp } from '../store/AppContext'
import type { PlacementQuestion, StageId } from '../types'

export function Placement({ subjectId }: { subjectId: string }) {
  const { state, go, update } = useApp()
  const subject = getSubject(subjectId)

  const [questions, setQuestions] = useState<PlacementQuestion[] | null>(null)
  const [error, setError] = useState('')
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [correct, setCorrect] = useState<boolean[]>([])
  const [suggested, setSuggested] = useState<StageId | null>(null)
  const [choice, setChoice] = useState<StageId | null>(null)

  const load = async () => {
    if (!subject) return
    setError('')
    setQuestions(null)
    try {
      setQuestions(await makePlacement(state.ai, subject.name))
    } catch (e) {
      setError(errMsg(e))
    }
  }

  useEffect(() => {
    void load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectId])

  if (!subject) return <p className="text-muted">That subject does not exist.</p>

  const back = (
    <button
      onClick={() => go({ name: 'subject', id: subjectId })}
      className="mb-6 inline-flex cursor-pointer items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
    >
      <ArrowLeft className="h-4 w-4" /> {subject.name}
    </button>
  )

  const confirm = () => {
    if (!choice) return
    update((s) => setStartStage(enroll(s, subjectId), subjectId, choice))
    go({ name: 'subject', id: subjectId })
  }

  if (suggested) {
    return (
      <div className="animate-fade-up">
        {back}
        <h1 className="text-4xl font-bold tracking-tight">Your starting point</h1>
        <p className="mt-3 text-muted">
          Based on your answers, we suggest starting at <strong className="text-ink">{stageLabel(suggested)}</strong>. Earlier stages stay open for review. Pick a different level if that feels off.
        </p>
        <div className="mt-6">
          <StagePicker value={choice} onChange={setChoice} />
        </div>
        <Button className="mt-6" variant="primary" onClick={confirm}>
          Start at {choice ? stageLabel(choice) : '…'}
        </Button>
      </div>
    )
  }

  const q = questions?.[i]

  const check = () => {
    if (picked === null || !q) return
    setChecked(true)
    setCorrect((c) => {
      const n = [...c]
      n[i] = picked === q.answer
      return n
    })
  }

  const next = () => {
    if (!questions) return
    if (i + 1 >= questions.length) {
      const s = placeFromAnswers(questions, correct)
      setSuggested(s)
      setChoice(s)
      return
    }
    setI(i + 1)
    setPicked(null)
    setChecked(false)
  }

  return (
    <div>
      {back}
      <h1 className="text-4xl font-bold tracking-tight">Placement test</h1>
      <p className="mt-2 mb-8 text-muted">{subject.name}. Answer what you can; guessing is fine, and there is no penalty.</p>

      {!questions && !error && <Spinner label="Writing your test" />}
      {error && (
        <Notice
          action={
            <div className="flex gap-2">
              <Button onClick={() => void load()}>Try again</Button>
              <Button variant="ghost" onClick={() => go({ name: 'subject', id: subjectId })}>
                Choose a level myself
              </Button>
            </div>
          }
        >
          {error}
        </Notice>
      )}

      {questions && q && (
        <div className="animate-fade-in">
          <div className="mb-6 flex items-center gap-3 text-sm text-muted">
            <span>
              Question {i + 1} of {questions.length}
            </span>
            <ProgressBar value={((i + (checked ? 1 : 0)) / questions.length) * 100} className="flex-1" />
          </div>
          <div key={i} className="animate-fade-up">
            <h2 className="text-2xl font-bold leading-snug">{q.question}</h2>
            <div className="mt-6 space-y-2">
              {q.options.map((opt, idx) => {
                const right = checked && idx === q.answer
                const wrong = checked && idx === picked && idx !== q.answer
                return (
                  <button
                    key={idx}
                    disabled={checked}
                    onClick={() => setPicked(idx)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-left transition-colors duration-150 disabled:cursor-default ${
                      right ? 'border-good bg-good/10' : wrong ? 'border-bad bg-bad/10' : picked === idx ? 'border-ink bg-hover' : 'border-line hover:bg-hover'
                    }`}
                  >
                    <span className="flex-1">{opt}</span>
                    {right && <Check className="h-4 w-4 text-good" />}
                    {wrong && <X className="h-4 w-4 text-bad" />}
                  </button>
                )
              })}
            </div>
            {checked && q.explanation && <p className="mt-4 rounded-md bg-callout p-4 text-sm leading-relaxed animate-fade-in">{q.explanation}</p>}
            <div className="mt-6">
              {!checked ? (
                <Button variant="primary" disabled={picked === null} onClick={check}>
                  Check answer
                </Button>
              ) : (
                <Button variant="primary" onClick={next}>
                  {i + 1 >= questions.length ? 'See my level' : 'Next'}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

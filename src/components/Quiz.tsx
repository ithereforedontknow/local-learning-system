import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { errMsg, gradeShort } from '../lib/ai'
import { useApp } from '../store/AppContext'
import type { Quiz as QuizData, StageId } from '../types'
import { Button, Notice, ProgressBar, Spinner } from './ui'

/** One question at a time: four multiple-choice, then one short answer graded by the AI. */
export function Quiz({ quiz, stage, onDone }: { quiz: QuizData; stage: StageId; onDone: (score: number) => void }) {
  const { state } = useApp()
  const total = quiz.mcq.length + 1
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [points, setPoints] = useState(0)
  const [text, setText] = useState('')
  const [grading, setGrading] = useState(false)
  const [grade, setGrade] = useState<{ score: number; feedback: string } | null>(null)
  const [error, setError] = useState('')

  const isShort = i >= quiz.mcq.length
  const q = quiz.mcq[i]

  const check = () => {
    if (picked === null) return
    setChecked(true)
    if (picked === q.answer) setPoints((p) => p + 1)
  }

  const next = () => {
    setI((n) => n + 1)
    setPicked(null)
    setChecked(false)
  }

  const submitShort = async () => {
    setError('')
    setGrading(true)
    try {
      setGrade(await gradeShort(state.ai, stage, quiz.short.question, quiz.short.rubric, text.trim()))
    } catch (e) {
      setError(errMsg(e))
    } finally {
      setGrading(false)
    }
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex items-center gap-3 text-sm text-muted">
        <span>
          Question {i + 1} of {total}
        </span>
        <ProgressBar value={((i + (checked || grade ? 1 : 0)) / total) * 100} className="flex-1" />
      </div>

      {!isShort ? (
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
                    right
                      ? 'border-good bg-good/10'
                      : wrong
                        ? 'border-bad bg-bad/10'
                        : picked === idx
                          ? 'border-ink bg-hover'
                          : 'border-line hover:bg-hover'
                  }`}
                >
                  <span className="flex-1">{opt}</span>
                  {right && <Check className="h-4 w-4 text-good" />}
                  {wrong && <X className="h-4 w-4 text-bad" />}
                </button>
              )
            })}
          </div>
          {checked && (
            <p className="mt-4 rounded-md bg-callout p-4 text-sm leading-relaxed animate-fade-in">
              <strong>{picked === q.answer ? 'Correct. ' : 'Not quite. '}</strong>
              {q.explanation}
            </p>
          )}
          <div className="mt-6">
            {!checked ? (
              <Button variant="primary" disabled={picked === null} onClick={check}>
                Check answer
              </Button>
            ) : (
              <Button variant="primary" onClick={next}>
                Next
              </Button>
            )}
          </div>
        </div>
      ) : (
        <div key="short" className="animate-fade-up">
          <h2 className="text-2xl font-bold leading-snug">{quiz.short.question}</h2>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={!!grade || grading}
            rows={4}
            placeholder="Answer in a sentence or two"
            className="mt-6 w-full rounded-md border border-line bg-transparent p-3 outline-none transition-colors focus:border-ink disabled:opacity-60"
          />
          {grading && (
            <div className="mt-3">
              <Spinner label="Marking your answer" />
            </div>
          )}
          {error && (
            <div className="mt-3">
              <Notice>{error}</Notice>
            </div>
          )}
          {grade && (
            <p className="mt-4 rounded-md bg-callout p-4 text-sm leading-relaxed animate-fade-in">
              <strong>{grade.score >= 1 ? 'Full marks. ' : grade.score > 0 ? 'Partly there. ' : 'Not this time. '}</strong>
              {grade.feedback}
            </p>
          )}
          <div className="mt-6">
            {!grade ? (
              <Button variant="primary" disabled={!text.trim() || grading} onClick={submitShort}>
                Submit answer
              </Button>
            ) : (
              <Button variant="primary" onClick={() => onDone((points + grade.score) / total)}>
                See results
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

import { useState } from 'react'
import { Check, X } from 'lucide-react'
import type { QuizMcq } from '../types'
import { Button, ProgressBar } from './ui'

/** One multiple-choice question at a time, with an explanation after each answer. */
export function Quiz({ questions, onDone, onAnswer }: { questions: QuizMcq[]; onDone: (score: number) => void; onAnswer?: (q: QuizMcq, correct: boolean) => void }) {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [correct, setCorrect] = useState(0)

  const q = questions[i]
  const last = i + 1 >= questions.length

  const check = () => {
    if (picked === null) return
    setChecked(true)
    if (picked === q.answer) setCorrect((c) => c + 1)
    onAnswer?.(q, picked === q.answer)
  }

  const next = () => {
    if (last) {
      onDone(correct / questions.length)
      return
    }
    setI(i + 1)
    setPicked(null)
    setChecked(false)
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex items-center gap-3 text-sm text-muted">
        <span>
          Question {i + 1} of {questions.length}
        </span>
        <ProgressBar value={((i + (checked ? 1 : 0)) / questions.length) * 100} className="flex-1" />
      </div>

      <div key={i} className="animate-fade-up">
        <h2 className="font-head text-2xl font-bold leading-snug">{q.question}</h2>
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
          <p className="mt-4 animate-fade-in rounded-md bg-callout p-4 text-sm leading-relaxed">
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
              {last ? 'See results' : 'Next'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

import { useRef, useState } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import { Button } from './ui'
import { isCorrect, makeProblems, showAnswer, type Problem } from '../lib/problems'

/** Typed-answer practice with brand new numbers every time. It never changes XP or levels. */
export function Practice({ topicId, onBack }: { topicId: string; onBack: () => void }) {
  const [problems, setProblems] = useState<Problem[]>(() => makeProblems(topicId))
  const [i, setI] = useState(0)
  const [typed, setTyped] = useState('')
  const [checked, setChecked] = useState<boolean | null>(null)
  const [right, setRight] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const done = i >= problems.length
  const p = problems[i]

  const check = () => {
    if (!typed.trim() || checked !== null) return
    const ok = isCorrect(p, typed)
    setChecked(ok)
    if (ok) setRight((r) => r + 1)
  }
  const next = () => {
    setI((n) => n + 1)
    setTyped('')
    setChecked(null)
    setTimeout(() => inputRef.current?.focus(), 0)
  }
  const again = () => {
    setProblems(makeProblems(topicId))
    setI(0)
    setRight(0)
    setTyped('')
    setChecked(null)
  }

  if (done)
    return (
      <div className="animate-fade-up rounded-md border border-line p-8 text-center">
        <div className="font-head text-4xl font-bold">
          {right} of {problems.length}
        </div>
        <p className="mt-2 text-muted">Practice does not change your levels. It is just for getting faster and surer.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button variant="primary" onClick={again}>
            Five new problems
          </Button>
          <Button onClick={onBack}>Back to the lesson</Button>
        </div>
      </div>
    )

  return (
    <div className="animate-fade-up">
      <div className="mb-2 text-sm text-muted">
        Problem {i + 1} of {problems.length}
      </div>
      <h2 className="font-head text-2xl font-bold leading-snug">{p.prompt}</h2>
      <div className="mt-5 flex gap-2">
        <input
          ref={inputRef}
          autoFocus
          inputMode="text"
          autoComplete="off"
          value={typed}
          disabled={checked !== null}
          onChange={(e) => setTyped(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (checked === null ? check() : next())}
          aria-label="Your answer"
          placeholder="Type your answer"
          className="w-full max-w-xs rounded-md border border-line bg-transparent px-3 py-2 outline-none transition-colors focus:border-ink disabled:opacity-70"
        />
        {checked === null ? (
          <Button variant="primary" onClick={check} disabled={!typed.trim()}>
            Check
          </Button>
        ) : (
          <Button variant="primary" onClick={next}>
            {i + 1 === problems.length ? 'Finish' : 'Next'} <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>
      {checked !== null && (
        <div className={`mt-4 flex animate-fade-up items-start gap-2 rounded-md p-4 text-sm ${checked ? 'bg-good/10' : 'bg-bad/10'}`} role="status">
          {checked ? <Check className="mt-0.5 h-4 w-4 text-good" /> : <X className="mt-0.5 h-4 w-4 text-bad" />}
          <div>
            {checked ? <strong>Correct.</strong> : (
              <>
                <strong>Not quite.</strong> The answer is {showAnswer(p)}. {p.hint}
              </>
            )}
          </div>
        </div>
      )}
      <button className="mt-8 cursor-pointer text-sm text-muted underline-offset-2 hover:underline" onClick={onBack}>
        Back to the lesson
      </button>
    </div>
  )
}

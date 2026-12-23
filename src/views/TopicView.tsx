import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Calculator, Flag, Layers, Maximize2, NotebookPen, Sparkles, X } from 'lucide-react'
import { Figure } from '../components/Figures'
import { Notes } from '../components/Notes'
import { Practice } from '../components/Practice'
import { Quiz } from '../components/Quiz'
import { ScoreRing } from '../components/ScoreRing'
import { Stepper } from '../components/Stepper'
import { Button, Spinner } from '../components/ui'
import { getSubject, getTopic, stageLabel } from '../data/curriculum'
import { cardId, loadTopic, quizFor } from '../lib/content'
import { accentFor } from '../lib/accent'
import { Markdown } from '../lib/markdown'
import { hasProblems } from '../lib/problems'
import { appendNote } from '../lib/notes'
import { recordAnswer } from '../lib/mistakes'
import { inPlan } from '../lib/today'
import { isUnlocked, levelInfo, nextTopic, recordResult, subjectXp } from '../lib/progress'
import { useApp } from '../store/AppContext'
import { useFocus } from '../store/FocusContext'
import { useRegisterTutor } from '../store/TutorContext'
import type { QuizMcq, Topic, TopicContent } from '../types'

type Phase = 'lesson' | 'recall' | 'quiz' | 'result' | 'practice'

const REPORT_URL = import.meta.env.VITE_REPORT_URL as string | undefined

interface Result {
  score: number
  xp: number
  passed: boolean
  newCards: number
  level?: number
  next?: Topic
}

export function TopicView({ subjectId, topicId }: { subjectId: string; topicId: string }) {
  const { state, go, update } = useApp()
  const { setFocusMode } = useFocus()
  const subject = getSubject(subjectId)
  const topic = getTopic(subjectId, topicId)
  const sp = state.subjects[subjectId]

  const [phase, setPhase] = useState<Phase>('lesson')
  const [content, setContent] = useState<TopicContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [questions, setQuestions] = useState<QuizMcq[]>([])
  const [recall, setRecall] = useState('')
  const [revealed, setRevealed] = useState(false)
  const [recallSaved, setRecallSaved] = useState(false)
  const [result, setResult] = useState<Result | null>(null)

  useEffect(() => {
    if (!topic) return
    let on = true
    void loadTopic(topic).then((c) => {
      if (!on) return
      setContent(c)
      setLoading(false)
    })
    return () => {
      on = false
    }
  }, [topic])

  useRegisterTutor(
    subject && topic && content
      ? { topicId, topicTitle: topic.title, subjectName: subject.name, stage: topic.stage, lesson: content.lesson }
      : null,
  )

  if (!subject || !topic || !sp) return <p className="text-muted">That topic does not exist.</p>

  if (!isUnlocked(sp, topic)) {
    return (
      <div>
        <p className="text-muted">Finish the previous topic to unlock this one.</p>
        <Button className="mt-4" onClick={() => go({ name: 'subject', id: subjectId })}>
          <ArrowLeft className="h-4 w-4" /> Back to {subject.name}
        </Button>
      </div>
    )
  }

  const startQuiz = () => {
    if (!content) return
    setQuestions(quizFor(content))
    setPhase('quiz')
  }

  const finish = (score: number) => {
    if (!content) return
    const ids = content.cards.map((_, i) => cardId(topicId, i))
    const r = recordResult(state, subjectId, topicId, score, ids)
    update(() => r.state)
    const before = levelInfo(subjectXp(state.subjects[subjectId]), state.prefs.xpPerLevel).level
    const after = levelInfo(subjectXp(r.state.subjects[subjectId]), state.prefs.xpPerLevel).level
    setResult({ score, xp: r.xp, passed: r.passed, newCards: r.newCards, level: after > before ? after : undefined, next: nextTopic(subjectId, r.state.subjects[subjectId]) })
    setPhase('result')
  }

  const saveRecall = async () => {
    await appendNote(topicId, `Recall: ${recall.trim()}`)
    setRecallSaved(true)
  }

  const phases: Phase[] = ['lesson', 'recall', 'quiz']
  const phaseIndex = phases.indexOf(phase)
  const accent = accentFor(subjectId)
  const reportHref = REPORT_URL ? `${REPORT_URL}${REPORT_URL.includes('?') ? '&' : '?'}topic=${encodeURIComponent(topicId)}` : null

  return (
    <div>
      <button
        onClick={() => go({ name: 'subject', id: subjectId })}
        className="mb-6 inline-flex cursor-pointer items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> {subject.name}
      </button>

      <div className="mb-8 flex flex-wrap items-start gap-4">
        <div className="min-w-0 flex-1">
          <div className="text-sm text-muted">{stageLabel(topic.stage)}</div>
          <h1 className="font-head text-4xl font-bold tracking-tight">{topic.title}</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => setFocusMode(true)} aria-label="Focus mode">
            <Maximize2 className="h-4 w-4" /> Focus
          </Button>
        </div>
      </div>

      {loading && <Spinner label="Opening lesson" />}

      {!loading && !content && (
        <div className="rounded-md bg-callout p-4 text-sm">This lesson has not been written yet. It is coming in a later update.</div>
      )}

      {!loading && content && phaseIndex >= 0 && (
        <Stepper steps={['Learn', 'Recall', 'Quiz']} current={phaseIndex} accent={accent} onPick={(i) => i < phaseIndex && setPhase(phases[i])} />
      )}

      {content && phase === 'lesson' && (
        <div className="animate-fade-in">
          <Figure topicId={topicId} />
          <Markdown source={content.lesson} />
          <div className="mt-10 border-t border-line pt-6">
            <Notes topicId={topicId} />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button variant="primary" onClick={() => setPhase('recall')}>
              I have read it. Test my recall <ArrowRight className="h-4 w-4" />
            </Button>
            {hasProblems(topicId) && (
              <Button onClick={() => setPhase('practice')}>
                <Calculator className="h-4 w-4" /> Practice problems
              </Button>
            )}
            <button className="cursor-pointer text-sm text-muted underline-offset-2 hover:underline" onClick={startQuiz}>
              Skip to the quiz
            </button>
          </div>

          {!state.ai.enabled && !state.hints.tutor && (
            <div className="mt-8 flex items-start gap-3 rounded-md bg-callout p-4 text-sm">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
              <p className="flex-1 text-muted">
                Stuck on something? An optional AI tutor can answer questions about this lesson. It is off unless you set it up.{' '}
                <button className="cursor-pointer text-ink underline underline-offset-2" onClick={() => go({ name: 'settings' })}>
                  Learn more
                </button>
              </p>
              <button className="cursor-pointer text-muted hover:text-ink" aria-label="Dismiss" onClick={() => update((st) => ({ ...st, hints: { ...st.hints, tutor: true } }))}>
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
          {reportHref && (
            <p className="mt-6 text-sm text-muted">
              <a href={reportHref} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1.5 underline-offset-2 hover:underline">
                <Flag className="h-3.5 w-3.5" /> Spotted a mistake? Report it
              </a>
            </p>
          )}
        </div>
      )}

      {content && phase === 'recall' && (
        <div className="animate-fade-up">
          <h2 className="font-head text-2xl font-bold">Recall first</h2>
          <p className="mt-2 text-muted">
            Without looking back, write what you remember about "{topic.title}" in your own words. Trying to remember is what makes it stick. This is not graded, and it is only saved if you choose.
          </p>
          <textarea
            value={recall}
            onChange={(e) => setRecall(e.target.value)}
            disabled={revealed}
            rows={6}
            placeholder="What are the main ideas? Can you give an example?"
            className="mt-5 w-full resize-y rounded-md border border-line bg-transparent p-3 leading-relaxed outline-none transition-colors focus:border-ink disabled:opacity-70"
          />

          {revealed && (
            <div className="mt-5 animate-fade-up rounded-md bg-callout p-5">
              <div className="mb-2 font-head font-bold">Key points to compare with</div>
              <ul className="list-disc space-y-1.5 pl-5">
                {content.keyPoints.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">Anything you missed? Go back to the lesson for it, then take the quiz.</p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {!revealed ? (
              <Button variant="primary" onClick={() => setRevealed(true)}>
                Check against the key points
              </Button>
            ) : (
              <>
                <Button variant="primary" onClick={startQuiz}>
                  Start the quiz <ArrowRight className="h-4 w-4" />
                </Button>
                {recall.trim() && (
                  <Button onClick={() => void saveRecall()} disabled={recallSaved}>
                    <NotebookPen className="h-4 w-4" /> {recallSaved ? 'Saved to notes' : 'Save to my notes'}
                  </Button>
                )}
              </>
            )}
            <Button variant="ghost" onClick={() => setPhase('lesson')}>
              Back to lesson
            </Button>
          </div>
        </div>
      )}

      {content && phase === 'practice' && <Practice topicId={topicId} onBack={() => setPhase('lesson')} />}

      {content && phase === 'quiz' && <Quiz questions={questions} onDone={finish} onAnswer={(q, ok) => topic && update((s) => recordAnswer(s, topicId, topic.title, q, ok))} />}

      {phase === 'result' && result && (
        <div className="animate-fade-up rounded-md border border-line p-8 text-center">
          <ScoreRing score={result.score} color={result.passed ? accent : 'var(--muted)'} />
          {result.level && (
            <div className="mx-auto mt-5 w-fit animate-pop rounded-full px-3 py-1 text-sm font-bold" style={{ background: accent, color: 'var(--paper)' }}>
              Level {result.level} reached
            </div>
          )}
          <p className="mt-4 text-muted">
            {result.passed
              ? result.xp > 0
                ? `Topic complete. You earned ${result.xp} XP.`
                : 'Nicely done. You had already completed this topic, so no new XP.'
              : `You need ${Math.round(state.prefs.passMark * 100)}% to move on. Review the lesson and try again.`}
          </p>
          {result.newCards > 0 && (
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted">
              <Layers className="h-4 w-4" /> {result.newCards} flashcards added to your review deck
            </p>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {result.passed && inPlan() && (
              <Button variant="primary" onClick={() => go({ name: 'today' })}>
                Back to today's plan <ArrowRight className="h-4 w-4" />
              </Button>
            )}
            {result.passed && result.next && (
              <Button variant="primary" onClick={() => go({ name: 'topic', subjectId, topicId: result.next!.id })}>
                Next: {result.next.title} <ArrowRight className="h-4 w-4" />
              </Button>
            )}
            {result.passed && !result.next && (
              <Button variant="primary" onClick={() => go({ name: 'subject', id: subjectId })}>
                Back to {subject.name}
              </Button>
            )}
            {!result.passed && (
              <Button variant="primary" onClick={() => setPhase('lesson')}>
                Review lesson
              </Button>
            )}
            <Button onClick={startQuiz}>{result.passed ? 'Try new questions' : 'Retake the quiz'}</Button>
            {hasProblems(topicId) && (
              <Button onClick={() => setPhase('practice')}>
                <Calculator className="h-4 w-4" /> Practice problems
              </Button>
            )}
          </div>
        </div>
      )}

    </div>
  )
}

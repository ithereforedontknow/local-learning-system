import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, RefreshCw, Sparkles, Trophy } from 'lucide-react'
import { Quiz } from '../components/Quiz'
import { Tutor } from '../components/Tutor'
import { Button, Notice, Spinner } from '../components/ui'
import { getSubject, getTopic, stageLabel } from '../data/curriculum'
import { errMsg, makeLesson, makeQuiz } from '../lib/ai'
import { isUnlocked, nextTopic, PASS_MARK, recordResult } from '../lib/progress'
import { Markdown } from '../lib/markdown'
import { get, set } from '../lib/storage'
import { useApp } from '../store/AppContext'
import type { Quiz as QuizData, Topic } from '../types'

type Phase = 'lesson' | 'quiz' | 'result'

interface Result {
  score: number
  xp: number
  passed: boolean
  next?: Topic
}

export function TopicView({ subjectId, topicId }: { subjectId: string; topicId: string }) {
  const { state, go, update } = useApp()
  const subject = getSubject(subjectId)
  const topic = getTopic(subjectId, topicId)
  const sp = state.subjects[subjectId]

  const [phase, setPhase] = useState<Phase>('lesson')
  const [lesson, setLesson] = useState('')
  const [lessonLoading, setLessonLoading] = useState(true)
  const [lessonError, setLessonError] = useState('')
  const [quiz, setQuiz] = useState<QuizData | null>(null)
  const [quizError, setQuizError] = useState('')
  const [result, setResult] = useState<Result | null>(null)
  const [tutorOpen, setTutorOpen] = useState(false)

  const loadLesson = async (force: boolean) => {
    if (!subject || !topic) return
    setLessonError('')
    setLessonLoading(true)
    try {
      if (!force) {
        const cached = await get<string>(`lesson:${topicId}`)
        if (cached) {
          setLesson(cached)
          return
        }
      }
      const text = await makeLesson(state.ai, subject.name, topic.stage, topic.title)
      await set(`lesson:${topicId}`, text)
      setLesson(text)
    } catch (e) {
      setLessonError(errMsg(e))
    } finally {
      setLessonLoading(false)
    }
  }

  useEffect(() => {
    void loadLesson(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId])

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

  const startQuiz = async () => {
    setPhase('quiz')
    setQuiz(null)
    setQuizError('')
    try {
      setQuiz(await makeQuiz(state.ai, subject.name, topic.stage, topic.title, lesson))
    } catch (e) {
      setQuizError(errMsg(e))
    }
  }

  const finish = (score: number) => {
    const r = recordResult(state, subjectId, topicId, score)
    update(() => r.state)
    setResult({ score, xp: r.xp, passed: r.passed, next: nextTopic(subjectId, r.state.subjects[subjectId]) })
    setPhase('result')
  }

  const settingsButton = !state.ai.apiKey && (
    <Button onClick={() => go({ name: 'settings' })}>
      Open settings <ArrowRight className="h-4 w-4" />
    </Button>
  )

  return (
    <div>
      <button
        onClick={() => go({ name: 'subject', id: subjectId })}
        className="mb-6 inline-flex cursor-pointer items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> {subject.name}
      </button>

      <div className="mb-8 flex items-start gap-4">
        <div className="flex-1">
          <div className="text-sm text-muted">{stageLabel(topic.stage)}</div>
          <h1 className="text-4xl font-bold tracking-tight">{topic.title}</h1>
        </div>
        <Button onClick={() => setTutorOpen(true)} disabled={!state.ai.apiKey}>
          <Sparkles className="h-4 w-4" /> Ask tutor
        </Button>
      </div>

      {phase === 'lesson' && (
        <>
          {lessonLoading && <Spinner label="Writing your lesson" />}
          {lessonError && <Notice action={settingsButton || <Button onClick={() => void loadLesson(true)}>Try again</Button>}>{lessonError}</Notice>}
          {!lessonLoading && lesson && (
            <div className="animate-fade-in">
              <Markdown source={lesson} />
              <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                <Button variant="primary" onClick={() => void startQuiz()}>
                  Take the quiz <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost" onClick={() => void loadLesson(true)}>
                  <RefreshCw className="h-4 w-4" /> Rewrite lesson
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      {phase === 'quiz' && (
        <>
          {!quiz && !quizError && <Spinner label="Preparing your quiz" />}
          {quizError && (
            <Notice
              action={
                <div className="flex gap-2">
                  <Button onClick={() => void startQuiz()}>Try again</Button>
                  <Button variant="ghost" onClick={() => setPhase('lesson')}>
                    Back to lesson
                  </Button>
                </div>
              }
            >
              {quizError}
            </Notice>
          )}
          {quiz && <Quiz quiz={quiz} stage={topic.stage} onDone={finish} />}
        </>
      )}

      {phase === 'result' && result && (
        <div className="animate-fade-up rounded-md border border-line p-8 text-center">
          <Trophy className={`mx-auto h-8 w-8 ${result.passed ? 'text-good' : 'text-muted'}`} />
          <div className="mt-4 text-5xl font-bold">{Math.round(result.score * 100)}%</div>
          <p className="mt-3 text-muted">
            {result.passed
              ? result.xp > 0
                ? `Topic complete. You earned ${result.xp} XP.`
                : 'Nicely done. You had already completed this topic, so no new XP.'
              : `You need ${Math.round(PASS_MARK * 100)}% to move on. Review the lesson and try again.`}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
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
            <Button onClick={() => void startQuiz()}>Retake with new questions</Button>
          </div>
        </div>
      )}

      {tutorOpen && (
        <Tutor
          topicId={topicId}
          topicTitle={topic.title}
          subjectName={subject.name}
          stage={topic.stage}
          lesson={lesson}
          onClose={() => setTutorOpen(false)}
        />
      )}
    </div>
  )
}

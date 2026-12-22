import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Layers, Trash2 } from 'lucide-react'
import { Quiz } from '../components/Quiz'
import { recordAnswer } from '../lib/mistakes'
import { Button, PageTitle, Spinner } from '../components/ui'
import { shuffle, shuffleMcq } from '../lib/content'
import { listSets, removeSet, type PracticeSet } from '../lib/library'
import { useApp } from '../store/AppContext'

export function SetView({ id }: { id: string }) {
  const { go, update } = useApp()
  const [set, setSet] = useState<PracticeSet | null | undefined>(undefined)
  const [phase, setPhase] = useState<'home' | 'quiz' | 'done'>('home')
  const [score, setScore] = useState(0)

  useEffect(() => {
    void listSets().then((all) => setSet(all.find((s) => s.id === id) ?? null))
  }, [id])

  const questions = useMemo(() => (set ? shuffle(set.quiz.map(shuffleMcq)) : []), [set, phase])

  if (set === undefined) return <Spinner />
  if (set === null)
    return (
      <div>
        <p className="text-muted">This practice set no longer exists.</p>
        <Button className="mt-4" onClick={() => go({ name: 'library' })}>
          Back to your library
        </Button>
      </div>
    )

  const remove = async () => {
    if (!confirm('Delete this practice set and its review cards?')) return
    await removeSet(set.id)
    update((s) => ({ ...s, cards: Object.fromEntries(Object.entries(s.cards).filter(([k]) => !k.startsWith(`lib:${set.id}#`))) }))
    go({ name: 'library' })
  }

  const back = (
    <button className="mb-4 inline-flex cursor-pointer items-center gap-1 text-sm text-muted hover:text-ink" onClick={() => go({ name: 'doc', id: set.docId })}>
      <ArrowLeft className="h-4 w-4" /> Back to the file
    </button>
  )

  if (phase === 'quiz')
    return (
      <div className="animate-fade-up">
        {back}
        <Quiz
          questions={questions}
          onAnswer={(q, ok) => update((s) => recordAnswer(s, `lib:${set.id}`, set.title, q, ok))}
          onDone={(s) => {
            setScore(s)
            setPhase('done')
          }}
        />
      </div>
    )

  if (phase === 'done')
    return (
      <div className="animate-fade-up">
        {back}
        <PageTitle>You got {Math.round(score * 100)}%</PageTitle>
        <p className="text-muted">Practice sets do not change your levels. Missed ideas are best revisited through the review cards.</p>
        <div className="mt-6 flex gap-2">
          <Button variant="primary" onClick={() => setPhase('quiz')}>
            Try again
          </Button>
          <Button onClick={() => setPhase('home')}>Done</Button>
        </div>
      </div>
    )

  return (
    <div className="animate-fade-up">
      {back}
      <PageTitle sub={`Pages ${set.from} to ${set.to} · made ${set.how === 'ai' ? 'with the AI tutor' : 'by you, without AI'}`}>{set.title}</PageTitle>
      {set.how === 'ai' && (
        <p className="mb-6 rounded-md bg-callout p-4 text-sm text-muted">
          These questions were written by an AI from the pages you chose. AI can make mistakes, so each answer shows the page it came from. Check it against your book if something looks off.
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {set.quiz.length > 0 && (
          <Button variant="primary" onClick={() => setPhase('quiz')}>
            Take the quiz ({set.quiz.length})
          </Button>
        )}
        {set.cards.length > 0 && (
          <Button onClick={() => go({ name: 'review' })}>
            <Layers className="h-4 w-4" /> Review cards ({set.cards.length})
          </Button>
        )}
        <Button variant="ghost" onClick={() => void remove()}>
          <Trash2 className="h-4 w-4" /> Delete
        </Button>
      </div>
      {set.cards.length > 0 && <p className="mt-4 text-sm text-muted">The cards were added to your daily Review.</p>}
    </div>
  )
}

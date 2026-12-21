import { ArrowRight, Flame, Layers, Library, Plus } from 'lucide-react'
import { subjectIcon } from '../components/icons'
import { Button, Notice, PageTitle, ProgressBar } from '../components/ui'
import { SUBJECTS, stageLabel } from '../data/curriculum'
import { hasContent } from '../lib/content'
import { currentStreak, dueCardIds, enroll, getDaily, levelInfo, nextTopic, subjectXp } from '../lib/progress'
import { useApp } from '../store/AppContext'

function greeting(): string {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

export function Home() {
  const { state, go, update, setAi } = useApp()
  const enrolled = SUBJECTS.filter((s) => state.subjects[s.id])
  const available = SUBJECTS.filter((s) => !state.subjects[s.id] && hasContent(s.id))
  const soon = SUBJECTS.filter((s) => !hasContent(s.id))
  const streak = currentStreak(state.streak)
  const daily = getDaily(state)
  const goal = state.prefs.dailyGoal
  const due = dueCardIds(state).length
  const showAiPrompt = !state.ai.enabled && !state.ai.promptDismissed

  return (
    <>
      <PageTitle sub="Pick up where you left off, or start something new.">
        {greeting()}, {state.profile?.name}
      </PageTitle>

      <section className="mb-8 grid gap-3 sm:grid-cols-2">
        <div className="rounded-md border border-line p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-head font-bold">Today</span>
            {streak > 0 && (
              <span className="inline-flex items-center gap-1 text-muted">
                <Flame className="h-4 w-4" /> {streak} day streak
              </span>
            )}
          </div>
          {goal > 0 ? (
            <>
              <ProgressBar value={Math.min(100, (daily.topics / goal) * 100)} className="mt-3" />
              <div className="mt-2 text-sm text-muted">
                {daily.topics >= goal ? 'Goal reached. ' : ''}
                {daily.topics} of {goal} topics · {daily.minutes} min focused
              </div>
            </>
          ) : (
            <div className="mt-3 text-sm text-muted">{daily.minutes} min focused today</div>
          )}
        </div>

        <button
          onClick={() => go({ name: 'review' })}
          className="cursor-pointer rounded-md border border-line p-4 text-left transition-colors duration-150 hover:bg-hover"
        >
          <div className="flex items-center gap-2 text-sm">
            <Layers className="h-4 w-4 text-muted" />
            <span className="font-head font-bold">Review</span>
          </div>
          <div className="mt-3 text-sm text-muted">
            {Object.keys(state.cards).length === 0
              ? 'Flashcards appear here after you pass a topic.'
              : due > 0
                ? `${due} card${due === 1 ? '' : 's'} due today`
                : 'Nothing due. You are caught up.'}
          </div>
        </button>
      </section>

      {showAiPrompt && (
        <div className="mb-8">
          <Notice
            action={
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => go({ name: 'settings' })}>
                  Learn more <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost" onClick={() => setAi({ ...state.ai, promptDismissed: true })}>
                  No thanks
                </Button>
              </div>
            }
          >
            <strong>Want an AI tutor?</strong> It is optional. Lessons, quizzes and flashcards already work fully without it. The tutor can answer your own questions about a lesson, with some trade-offs for privacy and cost.
          </Notice>
        </div>
      )}

      {enrolled.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-3 font-head text-sm font-bold uppercase tracking-wide text-muted">Your subjects</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {enrolled.map((s, i) => {
              const sp = state.subjects[s.id]
              const Icon = subjectIcon(s.icon)
              const { level, into, size } = levelInfo(subjectXp(sp))
              const next = nextTopic(s.id, sp)
              return (
                <button
                  key={s.id}
                  onClick={() => go({ name: 'subject', id: s.id })}
                  style={{ animationDelay: `${i * 40}ms` }}
                  className="animate-fade-up cursor-pointer rounded-md border border-line p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-hover"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-5 w-5 text-muted" />
                    <span className="flex-1 font-head font-bold">{s.name}</span>
                    <span className="text-xs text-muted">Level {level}</span>
                  </div>
                  <ProgressBar value={(into / size) * 100} className="mt-3" />
                  <div className="mt-3 truncate text-sm text-muted">
                    {!sp.startStage ? 'Choose where to start' : next ? `Next: ${next.title} · ${stageLabel(next.stage)}` : 'Every topic complete'}
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      )}

      {available.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-3 font-head text-sm font-bold uppercase tracking-wide text-muted">
            {enrolled.length ? 'Add a subject' : 'Choose a subject to begin'}
          </h2>
          <div className="divide-y divide-line rounded-md border border-line">
            {available.map((s) => {
              const Icon = subjectIcon(s.icon)
              return (
                <div key={s.id} className="flex items-center gap-3 px-4 py-3">
                  <Icon className="h-5 w-5 shrink-0 text-muted" />
                  <div className="min-w-0 flex-1">
                    <div className="font-head text-sm font-bold">{s.name}</div>
                    <div className="truncate text-xs text-muted">{s.blurb}</div>
                  </div>
                  <Button
                    onClick={() => {
                      update((st) => enroll(st, s.id))
                      go({ name: 'subject', id: s.id })
                    }}
                  >
                    <Plus className="h-4 w-4" /> Add
                  </Button>
                </div>
              )
            })}
          </div>
        </section>
      )}

      <section className="mb-12">
        <button
          onClick={() => go({ name: 'library' })}
          className="flex w-full cursor-pointer items-center gap-3 rounded-md border border-line p-4 text-left transition-colors hover:bg-hover"
        >
          <Library className="h-5 w-5 shrink-0 text-muted" />
          <span className="flex-1">
            <span className="block font-head font-bold">Your library</span>
            <span className="text-sm text-muted">Add your own PDFs or notes and turn them into quizzes and review cards.</span>
          </span>
          <ArrowRight className="h-4 w-4 text-muted" />
        </button>
      </section>

      {soon.length > 0 && (
        <section>
          <h2 className="mb-3 font-head text-sm font-bold uppercase tracking-wide text-muted">Coming soon</h2>
          <div className="flex flex-wrap gap-2">
            {soon.map((s) => (
              <span key={s.id} className="rounded-md border border-line px-2.5 py-1 text-sm text-muted">
                {s.name}
              </span>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

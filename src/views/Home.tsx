import { ArrowRight, Flame, Plus } from 'lucide-react'
import { subjectIcon } from '../components/icons'
import { Button, Notice, PageTitle, ProgressBar } from '../components/ui'
import { SUBJECTS, stageLabel } from '../data/curriculum'
import { currentStreak, enroll, levelInfo, nextTopic, subjectXp } from '../lib/progress'
import { useApp } from '../store/AppContext'

function greeting(): string {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

export function Home() {
  const { state, go, update } = useApp()
  const enrolled = SUBJECTS.filter((s) => state.subjects[s.id])
  const others = SUBJECTS.filter((s) => !state.subjects[s.id])
  const streak = currentStreak(state.streak)

  return (
    <>
      <PageTitle
        sub={
          streak > 0 ? (
            <span className="inline-flex items-center gap-1.5">
              <Flame className="h-4 w-4" /> {streak} day streak
            </span>
          ) : (
            'Pick up where you left off, or start something new.'
          )
        }
      >
        {greeting()}, {state.profile?.name}
      </PageTitle>

      {!state.ai.apiKey && (
        <div className="mb-8">
          <Notice
            action={
              <Button onClick={() => go({ name: 'settings' })}>
                Open settings <ArrowRight className="h-4 w-4" />
              </Button>
            }
          >
            Lessons, quizzes and the tutor are written by an AI model. Add your API key to switch them on. It stays in this browser.
          </Notice>
        </div>
      )}

      {enrolled.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">Your subjects</h2>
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
                  className="group animate-fade-up cursor-pointer rounded-md border border-line p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-hover"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-5 w-5 text-muted" />
                    <span className="flex-1 font-bold">{s.name}</span>
                    <span className="text-xs text-muted">Level {level}</span>
                  </div>
                  <ProgressBar value={(into / size) * 100} className="mt-3" />
                  <div className="mt-3 truncate text-sm text-muted">
                    {!sp.startStage
                      ? 'Choose where to start'
                      : next
                        ? `Next: ${next.title} · ${stageLabel(next.stage)}`
                        : 'Every topic complete'}
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">
            {enrolled.length ? 'Add a subject' : 'Choose a subject to begin'}
          </h2>
          <div className="divide-y divide-line rounded-md border border-line">
            {others.map((s) => {
              const Icon = subjectIcon(s.icon)
              return (
                <div key={s.id} className="flex items-center gap-3 px-4 py-3">
                  <Icon className="h-5 w-5 shrink-0 text-muted" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold">{s.name}</div>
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
    </>
  )
}

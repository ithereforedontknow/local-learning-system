import { ArrowRight, Check, Flame } from 'lucide-react'
import { Button, PageTitle } from '../components/ui'
import { currentStreak } from '../lib/progress'
import { endPlan, startPlan, todayPlan } from '../lib/today'
import { useApp } from '../store/AppContext'

/** Today's plan, one step at a time. Finished steps lead back here. */
export function Today() {
  const { state, go } = useApp()
  const plan = todayPlan(state)
  const streak = currentStreak(state.streak)
  const finished = plan.steps.length > 0 && !plan.next

  const begin = () => {
    if (!plan.next) return
    startPlan()
    go(plan.next.to)
  }

  return (
    <>
      <PageTitle sub={plan.next ? `About ${plan.minutesLeft} minutes left` : undefined}>Today</PageTitle>

      {plan.steps.length === 0 ? (
        <div className="rounded-md border border-line p-8 text-center">
          <p className="font-head text-xl font-bold">Nothing planned yet</p>
          <p className="mt-2 text-sm text-muted">Add a subject from Home and your plan will appear here.</p>
          <Button className="mt-5" onClick={() => go({ name: 'home' })}>
            Back home
          </Button>
        </div>
      ) : (
        <>
          <ol className="space-y-2">
            {plan.steps.map((s, i) => {
              const current = s === plan.next
              return (
                <li key={s.id}>
                  <button
                    onClick={() => {
                      startPlan()
                      go(s.to)
                    }}
                    className={`flex w-full cursor-pointer items-center gap-4 rounded-md border p-4 text-left transition-colors hover:bg-hover ${current ? 'border-ink' : 'border-line'}`}
                  >
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${s.done ? 'border-good bg-good text-paper' : 'border-line text-muted'}`}>
                      {s.done ? <Check className="h-4 w-4" /> : <span className="text-xs font-bold">{i + 1}</span>}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block font-head font-bold ${s.done ? 'text-muted line-through' : ''}`}>{s.title}</span>
                      <span className="block text-sm text-muted">{s.detail}</span>
                    </span>
                    {!s.done && <ArrowRight className="h-4 w-4 shrink-0 text-muted" />}
                  </button>
                </li>
              )
            })}
          </ol>

          {finished ? (
            <div className="mt-6 animate-fade-up rounded-md border border-line p-8 text-center">
              <Check className="mx-auto h-8 w-8 text-good" />
              <p className="mt-3 font-head text-xl font-bold">You are done for today</p>
              {streak > 0 && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted">
                  <Flame className="h-4 w-4" /> {streak} day{streak === 1 ? '' : 's'} in a row
                </p>
              )}
              <div className="mt-5">
                <Button
                  onClick={() => {
                    endPlan()
                    go({ name: 'home' })
                  }}
                >
                  Back home
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-6">
              <Button variant="primary" onClick={begin}>
                {plan.steps.some((s) => s.done) ? 'Continue' : 'Start'}: {plan.next?.title} <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </>
      )}
    </>
  )
}

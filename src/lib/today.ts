import { SUBJECTS, stageLabel } from '../data/curriculum'
import type { AppState, View } from '../types'
import { dueCardIds, getDaily, nextTopic } from './progress'

export interface PlanStep {
  id: 'review' | 'mistakes' | 'learn'
  title: string
  detail: string
  done: boolean
  to: View
  /** Rough minutes this step takes. */
  mins: number
}

export interface Plan {
  steps: PlanStep[]
  next: PlanStep | undefined
  /** Minutes left in today's plan, rounded up to 5. */
  minutesLeft: number
}

/**
 * Today's plan: cards that are due, then questions you missed, then the next lesson.
 * Steps that have nothing to do are left out, so the plan stays short.
 */
export function todayPlan(state: AppState): Plan {
  const daily = getDaily(state)
  const steps: PlanStep[] = []

  const due = dueCardIds(state).length
  const hasDeck = Object.keys(state.cards).length > 0
  if (due > 0 || (hasDeck && daily.minutes + daily.topics > 0)) {
    steps.push({
      id: 'review',
      title: due > 0 ? `Review ${due} card${due === 1 ? '' : 's'}` : 'Review cards',
      detail: due > 0 ? 'Flashcards that are due today' : 'All caught up',
      done: due === 0,
      to: { name: 'review' },
      mins: Math.max(1, Math.round(Math.min(due, 20) * 0.3)),
    })
  }

  const missed = Object.keys(state.mistakes).length
  if (missed > 0 || daily.mistakes) {
    steps.push({
      id: 'mistakes',
      title: 'Practice your mistakes',
      detail: daily.mistakes ? 'Practiced today' : `${missed} question${missed === 1 ? '' : 's'} to revisit`,
      done: !!daily.mistakes || missed === 0,
      to: { name: 'mistakes' },
      mins: Math.max(1, Math.round(Math.min(missed, 8) * 0.4)),
    })
  }

  const enrolled = SUBJECTS.filter((s) => state.subjects[s.id])
  let learn: PlanStep | undefined
  for (const s of enrolled) {
    const sp = state.subjects[s.id]
    const next = sp.startStage ? nextTopic(s.id, sp) : undefined
    if (next) {
      learn = {
        id: 'learn',
        title: next.title,
        detail: `${s.name} · ${stageLabel(next.stage)}`,
        done: daily.topics > 0,
        to: { name: 'topic', subjectId: s.id, topicId: next.id },
        mins: 6,
      }
      break
    }
  }
  if (!learn) {
    const fresh = enrolled.find((s) => !state.subjects[s.id].startStage)
    if (fresh) learn = { id: 'learn', title: `Choose where to start in ${fresh.name}`, detail: fresh.name, done: false, to: { name: 'subject', id: fresh.id }, mins: 2 }
  }
  if (learn) steps.push(learn)

  const left = steps.filter((s) => !s.done).reduce((n, s) => n + s.mins, 0)
  return { steps, next: steps.find((s) => !s.done), minutesLeft: left === 0 ? 0 : Math.max(5, Math.ceil(left / 5) * 5) }
}

/** True while the learner is working through the plan, so finished steps can lead back to it. */
const FLAG = 'reel:today'
export const startPlan = () => {
  try {
    sessionStorage.setItem(FLAG, '1')
  } catch {
    /* ignore */
  }
}
export const inPlan = () => {
  try {
    return sessionStorage.getItem(FLAG) === '1'
  } catch {
    return false
  }
}
export const endPlan = () => {
  try {
    sessionStorage.removeItem(FLAG)
  } catch {
    /* ignore */
  }
}

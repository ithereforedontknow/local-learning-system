import { STAGE_IDS, getSubject, topicsFor } from '../data/curriculum'
import type { AppState, Daily, StageId, Streak, SubjectProgress, Topic, TopicProgress } from '../types'

export const PASS_MARK = 0.7
export const XP_PER_LEVEL = 100
export const PASS_MARKS = [0.6, 0.7, 1]
export const XP_SIZES = [50, 100, 150]
/** Days until a card is due again, by Leitner box 1..5. */
export const INTERVALS = [1, 3, 7, 14, 30]

const rank = (s: StageId) => STAGE_IDS.indexOf(s)

/* ---------- xp and levels ---------- */

export function subjectXp(sp: SubjectProgress): number {
  return Object.values(sp.topics).reduce((n, t) => n + t.xpEarned, 0)
}

export function levelInfo(xp: number, size = XP_PER_LEVEL) {
  return { level: Math.floor(xp / size) + 1, into: xp % size, size }
}

/** 20 XP for a bare pass, up to 50 for a perfect score. Awarded once per topic. */
export function xpForScore(score: number): number {
  return Math.round(20 + 30 * score)
}

/* ---------- path through a subject ---------- */

/** Topics from the starting stage onward form the path; earlier stages are optional review. */
function pathFor(subjectId: string, start: StageId): Topic[] {
  return topicsFor(subjectId).filter((t) => rank(t.stage) >= rank(start))
}

export function isReview(sp: SubjectProgress, topic: Topic): boolean {
  return !!sp.startStage && rank(topic.stage) < rank(sp.startStage)
}

export function isUnlocked(sp: SubjectProgress, topic: Topic): boolean {
  if (!sp.startStage) return false
  if (isReview(sp, topic)) return true
  const path = pathFor(topic.subjectId, sp.startStage)
  const i = path.findIndex((t) => t.id === topic.id)
  if (i <= 0) return true
  return sp.topics[path[i - 1].id]?.status === 'done'
}

export function nextTopic(subjectId: string, sp: SubjectProgress): Topic | undefined {
  if (!sp.startStage) return undefined
  return pathFor(subjectId, sp.startStage).find((t) => sp.topics[t.id]?.status !== 'done')
}

export function stageCounts(subjectId: string, sp: SubjectProgress, stage: StageId) {
  const list = topicsFor(subjectId).filter((t) => t.stage === stage)
  return { done: list.filter((t) => sp.topics[t.id]?.status === 'done').length, total: list.length }
}

/* ---------- days, streaks, daily goal ---------- */

export function dayKey(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number)
  return dayKey(new Date(y, m - 1, d + n))
}

export function currentStreak(s: Streak, now = new Date()): number {
  if (!s.lastDay) return 0
  const y = new Date(now)
  y.setDate(y.getDate() - 1)
  return s.lastDay === dayKey(now) || s.lastDay === dayKey(y) ? s.count : 0
}

function touchStreak(s: Streak, now = new Date()): Streak {
  const today = dayKey(now)
  if (s.lastDay === today) return s
  return { count: currentStreak(s, now) + 1, lastDay: today }
}

export function getDaily(state: AppState): Daily {
  const today = dayKey()
  return state.daily.day === today ? state.daily : { day: today, topics: 0, minutes: 0 }
}

export function addMinutes(state: AppState, minutes: number): AppState {
  const d = getDaily(state)
  return { ...state, daily: { ...d, minutes: d.minutes + minutes }, streak: touchStreak(state.streak) }
}

/* ---------- flashcards (Leitner boxes) ---------- */

export function dueCardIds(state: AppState): string[] {
  const today = dayKey()
  return Object.entries(state.cards)
    .filter(([, c]) => c.due <= today)
    .sort((a, b) => a[1].due.localeCompare(b[1].due))
    .map(([id]) => id)
}

export function nextDue(state: AppState): string | null {
  const dues = Object.values(state.cards).map((c) => c.due)
  return dues.length ? dues.sort()[0] : null
}

/** Right answers move a card up a box (longer wait); a miss sends it back to box 1, due tomorrow. */
export function gradeCard(state: AppState, id: string, correct: boolean): AppState {
  const card = state.cards[id]
  if (!card) return state
  const box = correct ? Math.min(5, card.box + 1) : 1
  const due = addDays(dayKey(), correct ? INTERVALS[box - 1] : 1)
  return { ...state, cards: { ...state.cards, [id]: { box, due, at: Date.now() } } }
}

/* ---------- state changes ---------- */

export function enroll(state: AppState, subjectId: string): AppState {
  if (state.subjects[subjectId] || !getSubject(subjectId)) return state
  return {
    ...state,
    subjects: { ...state.subjects, [subjectId]: { startStage: null, topics: {} } },
    updatedAt: Date.now(),
  }
}

export function setStartStage(state: AppState, subjectId: string, stage: StageId): AppState {
  const sp = state.subjects[subjectId]
  if (!sp) return state
  return {
    ...state,
    subjects: { ...state.subjects, [subjectId]: { ...sp, startStage: stage } },
    updatedAt: Date.now(),
  }
}

/**
 * Record a finished quiz. The first time a topic is passed it earns XP,
 * counts toward today's goal, and adds the topic's flashcards to the review deck.
 */
export function recordResult(state: AppState, subjectId: string, topicId: string, score: number, cardIds: string[]) {
  const sp = state.subjects[subjectId]
  if (!sp) return { state, xp: 0, passed: false, newCards: 0 }
  const prev = sp.topics[topicId]
  const passed = score >= state.prefs.passMark - 1e-9
  const firstPass = passed && prev?.status !== 'done'
  const xp = firstPass ? xpForScore(score) : 0
  const now = Date.now()

  const tp: TopicProgress = {
    status: prev?.status === 'done' || passed ? 'done' : 'learning',
    bestScore: Math.max(prev?.bestScore ?? 0, score),
    attempts: (prev?.attempts ?? 0) + 1,
    xpEarned: (prev?.xpEarned ?? 0) + xp,
    updatedAt: now,
  }

  const cards = { ...state.cards }
  let newCards = 0
  if (firstPass) {
    for (const id of cardIds) {
      if (!cards[id]) {
        cards[id] = { box: 1, due: dayKey(), at: now }
        newCards++
      }
    }
  }

  const daily = getDaily(state)
  const next: AppState = {
    ...state,
    subjects: { ...state.subjects, [subjectId]: { ...sp, topics: { ...sp.topics, [topicId]: tp } } },
    cards,
    daily: firstPass ? { ...daily, topics: daily.topics + 1 } : daily,
    streak: touchStreak(state.streak),
    updatedAt: now,
  }
  return { state: next, xp, passed, newCards }
}

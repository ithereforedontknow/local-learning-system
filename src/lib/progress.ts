import { STAGE_IDS, getSubject, topicsFor } from '../data/curriculum'
import type { AppState, StageId, Streak, SubjectProgress, Topic, TopicProgress } from '../types'

export const PASS_MARK = 0.7
export const XP_PER_LEVEL = 100

const rank = (s: StageId) => STAGE_IDS.indexOf(s)

export function subjectXp(sp: SubjectProgress): number {
  return Object.values(sp.topics).reduce((n, t) => n + t.xpEarned, 0)
}

export function levelInfo(xp: number) {
  return { level: Math.floor(xp / XP_PER_LEVEL) + 1, into: xp % XP_PER_LEVEL, size: XP_PER_LEVEL }
}

/** 20 XP for a bare pass, up to 50 for a perfect score. Awarded once per topic. */
export function xpForScore(score: number): number {
  return Math.round(20 + 30 * score)
}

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

export function dayKey(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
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

export function recordResult(state: AppState, subjectId: string, topicId: string, score: number) {
  const sp = state.subjects[subjectId]
  if (!sp) return { state, xp: 0, passed: false }
  const prev = sp.topics[topicId]
  const passed = score >= PASS_MARK
  const xp = passed && prev?.status !== 'done' ? xpForScore(score) : 0
  const tp: TopicProgress = {
    status: prev?.status === 'done' || passed ? 'done' : 'learning',
    bestScore: Math.max(prev?.bestScore ?? 0, score),
    attempts: (prev?.attempts ?? 0) + 1,
    xpEarned: (prev?.xpEarned ?? 0) + xp,
    updatedAt: Date.now(),
  }
  const next: AppState = {
    ...state,
    subjects: { ...state.subjects, [subjectId]: { ...sp, topics: { ...sp.topics, [topicId]: tp } } },
    streak: touchStreak(state.streak),
    updatedAt: Date.now(),
  }
  return { state: next, xp, passed }
}

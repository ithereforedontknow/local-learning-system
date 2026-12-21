import type { CardState, StageId, SubjectProgress, SyncData, TopicProgress } from '../types'

/*
 * Optional cloud sync. The app is fully usable without it, and nothing is
 * sent anywhere unless the learner signs in. Synced: progress, flashcard
 * schedule, streak, preferences. Never synced: notes, the AI key, lesson text.
 *
 * An adapter only needs to sign in, pull the latest snapshot and push one.
 * The Discord adapter talks to a small backend you host (it must keep the
 * Discord client secret server-side), configured with VITE_SYNC_API_URL.
 *
 * Server contract:
 *   GET  {API}/auth/discord?return=<app url>   -> OAuth redirect; when done, redirect to
 *                                                 <app url>#sync_token=<token>&sync_user=<name>
 *   GET  {API}/sync   (Bearer token)           -> 200 SyncData JSON, or 404 if nothing saved yet
 *   PUT  {API}/sync   (Bearer token, SyncData) -> 204
 *   CORS must allow the app's origin and the Authorization header.
 */

export class UnauthorizedError extends Error {
  constructor() {
    super('Session expired. Sign in again.')
    this.name = 'UnauthorizedError'
  }
}

interface Session {
  token: string
  user: string
}

export interface SyncAdapter {
  id: string
  label: string
  configured: boolean
  session(): Session | null
  signIn(): void
  signOut(): void
  pull(): Promise<SyncData | null>
  push(data: SyncData): Promise<void>
}

const SESSION_KEY = 'lumen.sync.session'
const API = (import.meta.env?.VITE_SYNC_API_URL as string | undefined)?.replace(/\/$/, '') ?? ''

function readSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as Session) : null
  } catch {
    return null
  }
}

/** Call once at startup: picks up the token the backend puts in the URL after login. */
export function consumeAuthHash(): void {
  if (!location.hash.startsWith('#sync_token=')) return
  const p = new URLSearchParams(location.hash.slice(1))
  const token = p.get('sync_token')
  if (token) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ token, user: p.get('sync_user') ?? 'Discord user' }))
    } catch {
      /* storage blocked: sign-in simply will not persist */
    }
  }
  history.replaceState(null, '', location.pathname + location.search)
}

async function call(path: string, init: RequestInit): Promise<Response> {
  const s = readSession()
  if (!s) throw new UnauthorizedError()
  const res = await fetch(API + path, {
    ...init,
    headers: { ...(init.headers ?? {}), authorization: `Bearer ${s.token}`, 'content-type': 'application/json' },
  })
  if (res.status === 401) throw new UnauthorizedError()
  return res
}

export const discordAdapter: SyncAdapter = {
  id: 'discord',
  label: 'Discord',
  configured: API.length > 0,
  session: readSession,
  signIn() {
    const back = encodeURIComponent(location.origin + location.pathname)
    location.href = `${API}/auth/discord?return=${back}`
  },
  signOut() {
    try {
      localStorage.removeItem(SESSION_KEY)
    } catch {
      /* ignore */
    }
  },
  async pull() {
    const res = await call('/sync', { method: 'GET' })
    if (res.status === 404) return null
    if (!res.ok) throw new Error(`Sync failed (${res.status})`)
    return (await res.json()) as SyncData
  },
  async push(data) {
    const res = await call('/sync', { method: 'PUT', body: JSON.stringify(data) })
    if (!res.ok) throw new Error(`Sync failed (${res.status})`)
  },
}

export const ADAPTERS: SyncAdapter[] = [discordAdapter]

/* ---------- merge ---------- */

function betterTopic(a: TopicProgress, b: TopicProgress): TopicProgress {
  const pick =
    a.status !== b.status
      ? a.status === 'done'
        ? a
        : b
      : a.bestScore !== b.bestScore
        ? a.bestScore > b.bestScore
          ? a
          : b
        : a.updatedAt >= b.updatedAt
          ? a
          : b
  return { ...pick, attempts: Math.max(a.attempts, b.attempts) }
}

/**
 * Union merge so that progress made on two devices is never lost:
 * a topic keeps its best result, a flashcard keeps its latest review,
 * a streak keeps its most recent day.
 */
export function mergeData(a: SyncData, b: SyncData): SyncData {
  const aNewer = a.updatedAt >= b.updatedAt
  const newer = aNewer ? a : b
  const subjects: Record<string, SubjectProgress> = {}

  for (const id of new Set([...Object.keys(a.subjects), ...Object.keys(b.subjects)])) {
    const x = a.subjects[id]
    const y = b.subjects[id]
    if (!x || !y) {
      subjects[id] = (x ?? y)!
      continue
    }
    const topics = { ...x.topics }
    for (const [tid, tp] of Object.entries(y.topics)) topics[tid] = topics[tid] ? betterTopic(topics[tid], tp) : tp
    const first = aNewer ? x : y
    const second = aNewer ? y : x
    const startStage: StageId | null = first.startStage ?? second.startStage
    subjects[id] = { startStage, topics }
  }

  const cards: Record<string, CardState> = { ...a.cards }
  for (const [id, c] of Object.entries(b.cards ?? {})) {
    if (id.startsWith('lib:')) continue
    if (!cards[id] || c.at > cards[id].at) cards[id] = c
  }

  const streak =
    a.streak.lastDay !== b.streak.lastDay
      ? a.streak.lastDay > b.streak.lastDay
        ? a.streak
        : b.streak
      : a.streak.count >= b.streak.count
        ? a.streak
        : b.streak

  const daily =
    a.daily.day !== b.daily.day
      ? a.daily.day > b.daily.day
        ? a.daily
        : b.daily
      : { day: a.daily.day, topics: Math.max(a.daily.topics, b.daily.topics), minutes: Math.max(a.daily.minutes, b.daily.minutes) }

  return {
    ...newer,
    profile: newer.profile ?? a.profile ?? b.profile,
    subjects,
    cards,
    streak,
    daily,
    updatedAt: Math.max(a.updatedAt, b.updatedAt),
  }
}

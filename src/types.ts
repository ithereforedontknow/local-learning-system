export type StageId = 'elementary' | 'middle' | 'high' | 'college'

export interface Stage {
  id: StageId
  label: string
  blurb: string
}

export interface Subject {
  id: string
  name: string
  icon: string
  blurb: string
  stages: Record<StageId, string[]>
}

export interface Topic {
  id: string
  slug: string
  subjectId: string
  stage: StageId
  title: string
}

/* ---------- preferences ---------- */

export type ThemeId = 'paper' | 'sepia' | 'latte' | 'night' | 'mocha' | 'nord'
export type FontId = 'karla' | 'serif' | 'atkinson'

export interface Prefs {
  theme: ThemeId
  font: FontId
  textSize: 'sm' | 'md' | 'lg'
  width: 'narrow' | 'wide'
  focusMin: number
  breakMin: number
  /** Topics per day; 0 turns the goal off. */
  dailyGoal: number
  /** Share of quiz answers that must be right to pass a topic (0.6, 0.7 or 1). */
  passMark: number
  /** XP needed for each level. */
  xpPerLevel: number
}

/** A quiz question the learner got wrong, kept until they answer it right. */
export interface Mistake {
  /** Topic id, or "lib:<setId>" for a library set. */
  source: string
  label: string
  q: QuizMcq
  at: number
  misses: number
}

/* ---------- optional AI tutor (device-only, never synced) ---------- */

export type ProviderId = 'anthropic' | 'openai' | 'gemini' | 'ollama'

export interface AISettings {
  enabled: boolean
  promptDismissed: boolean
  provider: ProviderId
  model: string
  apiKey: string
  /** Only used by local models (Ollama). */
  baseUrl: string
}

/* ---------- progress ---------- */

export interface TopicProgress {
  status: 'learning' | 'done'
  bestScore: number
  attempts: number
  xpEarned: number
  updatedAt: number
}

export interface SubjectProgress {
  startStage: StageId | null
  topics: Record<string, TopicProgress>
}

export interface Streak {
  count: number
  lastDay: string
}

/** Leitner-style review state for one flashcard. */
export interface CardState {
  box: number
  due: string
  at: number
}

export interface Daily {
  day: string
  topics: number
  minutes: number
  /** Set once the learner has practiced their mistakes today. */
  mistakes?: boolean
}

export interface Profile {
  name: string
  createdAt: number
}

export interface AppState {
  profile: Profile | null
  prefs: Prefs
  ai: AISettings
  subjects: Record<string, SubjectProgress>
  streak: Streak
  cards: Record<string, CardState>
  mistakes: Record<string, Mistake>
  daily: Daily
  /** When the learner last exported a backup (ms), 0 if never. */
  lastBackup: number
  /** Small one-time hints the learner has already seen or dismissed. */
  hints: Record<string, true>
  updatedAt: number
}

/* ---------- bundled content ---------- */

export interface QuizMcq {
  question: string
  options: string[]
  answer: number
  explanation: string
}

export interface Flashcard {
  front: string
  back: string
}

export interface TopicContent {
  lesson: string
  keyPoints: string[]
  quiz: QuizMcq[]
  cards: Flashcard[]
}

/** One JSON file per subject and stage, keyed by topic slug. */
export type StageContent = Record<string, TopicContent>

export interface PlacementQuestion extends QuizMcq {
  stage: StageId
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export type View =
  | { name: 'home' }
  | { name: 'subject'; id: string }
  | { name: 'topic'; subjectId: string; topicId: string }
  | { name: 'placement'; subjectId: string }
  | { name: 'review' }
  | { name: 'notes' }
  | { name: 'mistakes' }
  | { name: 'today' }
  | { name: 'library' }
  | { name: 'doc'; id: string }
  | { name: 'set'; id: string }
  | { name: 'search' }
  | { name: 'settings' }

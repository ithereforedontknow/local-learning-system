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
  subjectId: string
  stage: StageId
  title: string
}

export type ProviderId = 'anthropic' | 'openai' | 'gemini'

export interface AISettings {
  provider: ProviderId
  model: string
  apiKey: string
}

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

export interface Profile {
  name: string
  createdAt: number
}

export interface AppState {
  profile: Profile | null
  theme: 'light' | 'dark'
  ai: AISettings
  subjects: Record<string, SubjectProgress>
  streak: Streak
  updatedAt: number
}

/** Everything that is allowed to leave the device. The API key never does. */
export type SyncData = Omit<AppState, 'ai'>

export interface QuizMcq {
  question: string
  options: string[]
  answer: number
  explanation: string
}

export interface Quiz {
  mcq: QuizMcq[]
  short: { question: string; rubric: string }
}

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
  | { name: 'settings' }

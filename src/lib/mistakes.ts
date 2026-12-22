import type { AppState, Mistake, QuizMcq } from '../types'

const MAX_MISTAKES = 150

function hash(s: string): string {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
}

export const mistakeKey = (source: string, question: string) => `${source}|${hash(question)}`

/**
 * Remember a wrong answer, or forget the question once it is answered right.
 * `source` is the topic id (or "lib:<setId>") the question came from.
 */
export function recordAnswer(state: AppState, source: string, label: string, q: QuizMcq, correct: boolean): AppState {
  const key = mistakeKey(source, q.question)
  const prev = state.mistakes[key]
  if (correct) {
    if (!prev) return state
    const { [key]: _gone, ...rest } = state.mistakes
    return { ...state, mistakes: rest }
  }
  let mistakes = { ...state.mistakes, [key]: { source, label, q, at: Date.now(), misses: (prev?.misses ?? 0) + 1 } satisfies Mistake }
  const keys = Object.keys(mistakes)
  if (keys.length > MAX_MISTAKES) {
    const oldest = keys.sort((a, b) => mistakes[a].at - mistakes[b].at).slice(0, keys.length - MAX_MISTAKES)
    mistakes = Object.fromEntries(Object.entries(mistakes).filter(([k]) => !oldest.includes(k)))
  }
  return { ...state, mistakes }
}

/** Newest first. */
export const mistakeList = (state: AppState): Mistake[] => Object.values(state.mistakes).sort((a, b) => b.at - a.at)

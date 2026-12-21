import { STAGE_IDS, getSubject, getTopic } from '../data/curriculum'
import { listSets } from './library'
import type { PlacementQuestion, QuizMcq, StageContent, StageId, Topic, TopicContent } from '../types'

/*
 * All lessons, quizzes and flashcards are bundled JSON files at
 * src/content/<subject>/<stage>.json, loaded on demand. Nothing is fetched
 * from the network, so reading and quizzes work offline and stay private.
 */
const files = import.meta.glob<{ default: StageContent }>('../content/*/*.json')
const fileKey = (subjectId: string, stage: StageId) => `../content/${subjectId}/${stage}.json`
const cache = new Map<string, Promise<StageContent | null>>()

export function hasContent(subjectId: string): boolean {
  return STAGE_IDS.some((st) => fileKey(subjectId, st) in files)
}

export function loadStage(subjectId: string, stage: StageId): Promise<StageContent | null> {
  const k = fileKey(subjectId, stage)
  const loader = files[k]
  if (!loader) return Promise.resolve(null)
  let p = cache.get(k)
  if (!p) {
    p = loader()
      .then((m) => m.default)
      .catch(() => {
        cache.delete(k)
        return null
      })
    cache.set(k, p)
  }
  return p
}

export async function loadTopic(topic: Topic): Promise<TopicContent | null> {
  return (await loadStage(topic.subjectId, topic.stage))?.[topic.slug] ?? null
}

/* ---------- shuffling ---------- */

export function shuffle<T>(list: T[]): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Authors tend to vary answer positions, but shuffle anyway so the pattern cannot be learned. */
export function shuffleMcq(q: QuizMcq): QuizMcq {
  const order = shuffle(q.options.map((_, i) => i))
  return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) }
}

/** Each topic keeps a bigger bank of questions; every attempt draws a fresh set from it. */
export const QUIZ_LENGTH = 5

export function quizFor(content: TopicContent): QuizMcq[] {
  return shuffle(content.quiz).slice(0, QUIZ_LENGTH).map(shuffleMcq)
}

/* ---------- placement test, built from the quiz bank ---------- */

export async function buildPlacement(subjectId: string): Promise<PlacementQuestion[]> {
  const out: PlacementQuestion[] = []
  for (const stage of STAGE_IDS) {
    const content = await loadStage(subjectId, stage)
    if (!content) continue
    // three questions per stage, from three different topics where possible
    const picks = shuffle(Object.values(content).filter((t) => t.quiz.length > 0)).slice(0, 3)
    for (const t of picks) {
      const q = shuffle(t.quiz)[0]
      out.push({ ...shuffleMcq(q), stage })
    }
  }
  return out
}

/** The first stage where the learner missed a question; all correct means college. */
export function placeFromAnswers(questions: PlacementQuestion[], correct: boolean[]): StageId {
  for (const stage of STAGE_IDS) {
    const idx = questions.map((q, i) => (q.stage === stage ? i : -1)).filter((i) => i >= 0)
    if (idx.length && idx.some((i) => !correct[i])) return stage
  }
  return 'college'
}

/* ---------- flashcards ---------- */

export interface LoadedCard {
  id: string
  front: string
  back: string
  topicTitle: string
  subjectName: string
  retry?: boolean
}

export const cardId = (topicId: string, n: number) => `${topicId}#${n}`

export async function loadCard(id: string): Promise<LoadedCard | null> {
  if (id.startsWith('lib:')) {
    const [setId, n] = id.slice(4).split('#')
    const set = (await listSets()).find((s) => s.id === setId)
    const card = set?.cards[Number(n)]
    return set && card ? { id, front: card.front, back: card.back, topicTitle: set.title, subjectName: 'Your library' } : null
  }
  const [topicId, n] = id.split('#')
  const [subjectId] = topicId.split(':')
  const topic = getTopic(subjectId, topicId)
  const subject = getSubject(subjectId)
  if (!topic || !subject) return null
  const card = (await loadTopic(topic))?.cards[Number(n)]
  return card ? { id, ...card, topicTitle: topic.title, subjectName: subject.name } : null
}

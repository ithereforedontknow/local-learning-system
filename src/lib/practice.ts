import type { AISettings } from '../types'
import { complete } from './ai'
import type { SetCard, SetQuestion } from './library'

/** Longest passage we will send in one go. Keeps cost and wait time sensible. */
export const MAX_WORDS = 7000

export interface PagedText {
  page: number
  text: string
}

const joinPages = (pages: PagedText[]) => pages.map((p) => `[Page ${p.page}]\n${p.text}`).join('\n\n')

const SYSTEM = `You write study material for a learner using ONLY the passage they give you.
Rules:
- Use nothing from outside the passage. If the passage does not clearly support a question, leave it out.
- Do not write summaries.
- Multiple choice questions have exactly 4 options and exactly one correct option. The wrong options must be plausible but clearly wrong according to the passage.
- "answer" is the index (0 to 3) of the correct option.
- "explanation" is one or two sentences saying why, based on the passage.
- "page" is the number from the [Page N] marker where the answer is found.
- Flashcards have a short "front" (a question or term) and a short "back" (the answer from the passage).
- Reply with JSON only, no other text, in this shape:
{"quiz":[{"question":"","options":["","","",""],"answer":0,"explanation":"","page":1}],"cards":[{"front":"","back":"","page":1}]}`

function parseJson(raw: string): unknown {
  const start = raw.indexOf('{')
  const end = raw.lastIndexOf('}')
  if (start < 0 || end <= start) throw new SyntaxError('No JSON in reply')
  return JSON.parse(raw.slice(start, end + 1))
}

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export function cleanSet(
  raw: unknown,
  range: [number, number],
): { quiz: SetQuestion[]; cards: SetCard[] } {
  const r = raw as { quiz?: unknown[]; cards?: unknown[] }
  const inRange = (p: unknown) => (typeof p === 'number' && p >= range[0] && p <= range[1] ? p : undefined)

  const quiz: SetQuestion[] = []
  for (const x of r.quiz ?? []) {
    const q = x as Record<string, unknown>
    const options = Array.isArray(q.options) ? q.options.map(str) : []
    const answer = q.answer
    if (!str(q.question) || options.length !== 4 || options.some((o) => !o)) continue
    if (new Set(options).size !== 4) continue
    if (typeof answer !== 'number' || !Number.isInteger(answer) || answer < 0 || answer > 3) continue
    const page = inRange(q.page)
    const why = str(q.explanation)
    quiz.push({
      question: str(q.question),
      options,
      answer,
      explanation: `${why}${page ? ` (Page ${page})` : ''}`.trim(),
      page,
    })
  }

  const cards: SetCard[] = []
  for (const x of r.cards ?? []) {
    const c = x as Record<string, unknown>
    if (!str(c.front) || !str(c.back)) continue
    const page = inRange(c.page)
    cards.push({ front: str(c.front), back: `${str(c.back)}${page ? `\n\nPage ${page}` : ''}`, page })
  }
  return { quiz, cards }
}

export async function generateSet(
  ai: AISettings,
  title: string,
  pages: PagedText[],
  size: { quiz: number; cards: number },
): Promise<{ quiz: SetQuestion[]; cards: SetCard[] }> {
  const range: [number, number] = [pages[0].page, pages[pages.length - 1].page]
  const ask = `Passage from "${title}":\n\n${joinPages(pages)}\n\nWrite up to ${size.quiz} multiple choice questions and up to ${size.cards} flashcards from this passage.`

  let lastError: unknown
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const reply = await complete(ai, [{ role: 'user', content: ask }], { system: SYSTEM, maxTokens: 4000 })
      const out = cleanSet(parseJson(reply), range)
      if (out.quiz.length + out.cards.length < 3) throw new SyntaxError('Too little usable material')
      return out
    } catch (e) {
      lastError = e
      if (!(e instanceof SyntaxError)) throw e // network and key problems are not worth retrying
    }
  }
  void lastError
  throw new Error('The AI did not return questions in a usable form. Try again, or pick a smaller range of pages.')
}

/** Only ever called when the learner asks for it. */
export async function summarize(ai: AISettings, title: string, pages: PagedText[]): Promise<string> {
  return complete(
    ai,
    [{ role: 'user', content: `Passage from "${title}":\n\n${joinPages(pages)}\n\nSummarise this passage as 5 to 8 short bullet points. Use only the passage.` }],
    { system: 'You summarise passages faithfully, using only the text given. Plain language, no preamble.', maxTokens: 900 },
  )
}

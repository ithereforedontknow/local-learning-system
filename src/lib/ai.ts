import type { AISettings, ChatMessage, PlacementQuestion, ProviderId, Quiz, QuizMcq, StageId } from '../types'
import { STAGE_IDS } from '../data/curriculum'

export const PROVIDERS: Record<
  ProviderId,
  { label: string; defaultModel: string; models: string[]; keyHint: string }
> = {
  anthropic: {
    label: 'Anthropic (Claude)',
    defaultModel: 'claude-sonnet-5-5',
    models: ['claude-sonnet-5-5', 'claude-haiku-5-5', 'claude-opus-5-5'],
    keyHint: 'console.anthropic.com',
  },
  openai: {
    label: 'OpenAI',
    defaultModel: 'gpt-4o-mini',
    models: ['gpt-4o-mini', 'gpt-4o'],
    keyHint: 'platform.openai.com',
  },
  gemini: {
    label: 'Google Gemini',
    defaultModel: 'gemini-2.5-flash',
    models: ['gemini-2.5-flash', 'gemini-2.5-pro'],
    keyHint: 'aistudio.google.com',
  },
}

export function errMsg(e: unknown): string {
  return e instanceof Error ? e.message : String(e)
}

interface CallOptions {
  system?: string
  json?: boolean
  maxTokens?: number
}

async function readError(res: Response): Promise<string> {
  const text = await res.text()
  try {
    const data = JSON.parse(text)
    const m = data?.error?.message ?? data?.error ?? data?.message
    if (m) return typeof m === 'string' ? m : JSON.stringify(m)
  } catch {
    /* not JSON */
  }
  return text.slice(0, 200) || `HTTP ${res.status}`
}

/** One round trip to whichever provider is selected. Called straight from the browser. */
export async function complete(ai: AISettings, messages: ChatMessage[], opts: CallOptions = {}): Promise<string> {
  const key = ai.apiKey.trim()
  if (!key) throw new Error('Add your API key in Settings to use the AI features.')
  const model = ai.model.trim() || PROVIDERS[ai.provider].defaultModel
  const maxTokens = opts.maxTokens ?? 4096

  let url: string
  let headers: Record<string, string> = { 'content-type': 'application/json' }
  let body: unknown

  if (ai.provider === 'anthropic') {
    url = 'https://api.anthropic.com/v1/messages'
    headers = {
      ...headers,
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    }
    body = { model, max_tokens: maxTokens, system: opts.system, messages }
  } else if (ai.provider === 'openai') {
    url = 'https://api.openai.com/v1/chat/completions'
    headers = { ...headers, authorization: `Bearer ${key}` }
    body = {
      model,
      messages: [...(opts.system ? [{ role: 'system', content: opts.system }] : []), ...messages],
      ...(opts.json ? { response_format: { type: 'json_object' } } : {}),
    }
  } else {
    url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`
    headers = { ...headers, 'x-goog-api-key': key }
    body = {
      ...(opts.system ? { systemInstruction: { parts: [{ text: opts.system }] } } : {}),
      contents: messages.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
      generationConfig: {
        maxOutputTokens: maxTokens,
        ...(opts.json ? { responseMimeType: 'application/json' } : {}),
      },
    }
  }

  let res: Response
  try {
    res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) })
  } catch {
    throw new Error(`Could not reach ${PROVIDERS[ai.provider].label}. Check your connection and try again.`)
  }
  if (!res.ok) throw new Error(await readError(res))
  const data = await res.json()

  let text = ''
  if (ai.provider === 'anthropic') {
    text = (data.content ?? []).filter((b: { type: string }) => b.type === 'text').map((b: { text: string }) => b.text).join('')
  } else if (ai.provider === 'openai') {
    text = data.choices?.[0]?.message?.content ?? ''
  } else {
    text = (data.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? '').join('')
  }
  if (!text.trim()) throw new Error('The model returned an empty reply. Try again.')
  return text
}

export async function testConnection(ai: AISettings): Promise<void> {
  await complete(ai, [{ role: 'user', content: 'Reply with the single word OK.' }])
}

/* ---------- prompts ---------- */

const LEVEL: Record<StageId, string> = {
  elementary: 'a child aged 6 to 11: very simple words, short sentences, friendly concrete examples',
  middle: 'a student aged 12 to 14: clear language, relatable examples, define new terms when introduced',
  high: 'a student aged 15 to 18: precise language, some abstraction, real-world applications',
  college: 'an adult general learner who is not specialising in math or engineering: rigorous but plain-spoken, practical',
}

const STYLE =
  'Write math in plain text (3/4, x^2, sqrt(9)) and never use LaTeX. Do not use tables or emoji. Be accurate; if something is debated, say so.'

export function makeLesson(ai: AISettings, subject: string, stage: StageId, topic: string) {
  return complete(
    ai,
    [
      {
        role: 'user',
        content: `Write a lesson called "${topic}" for the subject "${subject}".
Use Markdown with exactly this structure, and no top-level title:
an intro paragraph of 2-3 sentences,
## Key ideas (3-5 bullet points),
## Worked example (one concrete, step-by-step example),
## Common mistakes (2-3 bullet points),
## Remember (a 2-sentence summary).
Aim for 450-650 words.`,
      },
    ],
    { system: `You are an excellent teacher writing for ${LEVEL[stage]}. ${STYLE}`, maxTokens: 2500 },
  )
}

/* ---------- JSON helpers ---------- */

function extractJson(text: string): unknown {
  const stripped = text.replace(/```(?:json)?/gi, '')
  const start = stripped.search(/[{[]/)
  const end = Math.max(stripped.lastIndexOf('}'), stripped.lastIndexOf(']'))
  if (start < 0 || end < start) throw new SyntaxError('No JSON found')
  return JSON.parse(stripped.slice(start, end + 1))
}

async function askJson<T>(
  ai: AISettings,
  prompt: string,
  system: string,
  parse: (raw: unknown) => T,
  maxTokens = 3000,
): Promise<T> {
  let lastError: unknown
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const text = await complete(ai, [{ role: 'user', content: prompt }], { system, json: true, maxTokens })
      return parse(extractJson(text))
    } catch (e) {
      lastError = e
      // Only retry malformed output, not auth or network problems.
      if (!(e instanceof SyntaxError) && !(e instanceof Error && e.message.startsWith('Bad'))) throw e
    }
  }
  throw new Error(`The AI reply was not in the expected format (${errMsg(lastError)}). Please try again.`)
}

function asMcq(x: unknown): QuizMcq {
  const o = x as Record<string, unknown> | null
  if (
    !o ||
    typeof o.question !== 'string' ||
    !Array.isArray(o.options) ||
    o.options.length < 2 ||
    typeof o.answer !== 'number' ||
    o.answer < 0 ||
    o.answer >= o.options.length
  ) {
    throw new Error('Bad question shape')
  }
  return {
    question: o.question,
    options: o.options.map(String),
    answer: o.answer,
    explanation: typeof o.explanation === 'string' ? o.explanation : '',
  }
}

/** Models like to put the right answer in the same slot; shuffle and remap. */
function shuffleMcq(q: QuizMcq): QuizMcq {
  const order = q.options.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) }
}

/* ---------- quiz ---------- */

export function makeQuiz(ai: AISettings, subject: string, stage: StageId, topic: string, lesson: string): Promise<Quiz> {
  const prompt = `Create a short quiz on "${topic}" (${subject}) based on this lesson:

${lesson.slice(0, 3500)}

Return ONLY JSON in this shape:
{"mcq":[{"question":"","options":["","","",""],"answer":0,"explanation":""}],"short":{"question":"","rubric":""}}
Rules: exactly 4 multiple-choice questions with 4 options each; "answer" is the 0-based index of the correct option; "explanation" is one or two sentences; add 1 short-answer question that can be answered in 1-3 sentences, with a "rubric" listing the key points of a correct answer. Cover different parts of the lesson.`
  return askJson(ai, prompt, `You write fair quiz questions for ${LEVEL[stage]}. ${STYLE}`, (raw) => {
    const o = raw as { mcq?: unknown[]; short?: { question?: unknown; rubric?: unknown } }
    if (!Array.isArray(o.mcq) || o.mcq.length < 3) throw new Error('Bad quiz: missing questions')
    if (typeof o.short?.question !== 'string') throw new Error('Bad quiz: missing short answer')
    return {
      mcq: o.mcq.slice(0, 4).map(asMcq).map(shuffleMcq),
      short: { question: o.short.question, rubric: typeof o.short.rubric === 'string' ? o.short.rubric : '' },
    }
  })
}

export function gradeShort(
  ai: AISettings,
  stage: StageId,
  question: string,
  rubric: string,
  answer: string,
): Promise<{ score: number; feedback: string }> {
  const prompt = `Question: ${question}
Key points of a correct answer: ${rubric}
Learner's answer: ${answer}

Grade the answer. Return ONLY JSON: {"score":0,"feedback":""} where score is 1 if it covers the key ideas, 0.5 if partly right, 0 if wrong or empty. Feedback is 1-2 kind, specific sentences addressed to the learner.`
  return askJson(ai, prompt, `You are a fair, encouraging grader marking work by ${LEVEL[stage]}.`, (raw) => {
    const o = raw as { score?: unknown; feedback?: unknown }
    if (typeof o.score !== 'number') throw new Error('Bad grade')
    return { score: Math.min(1, Math.max(0, o.score)), feedback: typeof o.feedback === 'string' ? o.feedback : '' }
  }, 600)
}

/* ---------- placement ---------- */

export function makePlacement(ai: AISettings, subject: string): Promise<PlacementQuestion[]> {
  const prompt = `Write a placement test for the subject "${subject}" with 8 multiple-choice questions: exactly 2 each for the levels elementary, middle, high, college, in that order, getting steadily harder. Each question should test a core, widely-taught idea of that level and be answerable without a calculator.
Return ONLY JSON: {"questions":[{"stage":"elementary","question":"","options":["","","",""],"answer":0,"explanation":""}]}
"answer" is the 0-based index of the correct option.`
  return askJson(
    ai,
    prompt,
    `You design fair placement tests. Level guide: elementary = ${LEVEL.elementary}; middle = ${LEVEL.middle}; high = ${LEVEL.high}; college = ${LEVEL.college}. ${STYLE}`,
    (raw) => {
      const list = (raw as { questions?: unknown[] }).questions
      if (!Array.isArray(list) || list.length < 4) throw new Error('Bad placement test')
      return list.map((q) => {
        const stage = (q as { stage?: StageId }).stage
        if (!stage || !STAGE_IDS.includes(stage)) throw new Error('Bad placement stage')
        return { ...shuffleMcq(asMcq(q)), stage }
      })
    },
    3500,
  )
}

/** Easiest stage where the learner missed a question; all correct means college. */
export function placeFromAnswers(questions: PlacementQuestion[], correct: boolean[]): StageId {
  for (const stage of STAGE_IDS) {
    const idx = questions.map((q, i) => (q.stage === stage ? i : -1)).filter((i) => i >= 0)
    if (idx.length && idx.some((i) => !correct[i])) return stage
  }
  return 'college'
}

/* ---------- tutor ---------- */

export function tutorReply(
  ai: AISettings,
  history: ChatMessage[],
  ctx: { subject: string; topic: string; stage: StageId; lesson: string },
) {
  const system = `You are a friendly tutor helping a learner with "${ctx.topic}" in ${ctx.subject}. Speak to ${LEVEL[ctx.stage]}. Keep replies under 150 words unless asked for more. Prefer guiding the learner to the answer, and finish with a short check question when it helps. ${STYLE}

The lesson they are reading:
${ctx.lesson.slice(0, 5000) || '(not generated yet)'}`
  return complete(ai, history.slice(-12), { system, maxTokens: 1200 })
}

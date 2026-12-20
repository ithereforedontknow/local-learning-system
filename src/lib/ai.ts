import type { AISettings, ChatMessage, ProviderId, StageId } from '../types'

/*
 * The AI tutor is the only AI feature, and it is optional. Lessons, quizzes
 * and flashcards are bundled with the app and never use AI.
 */

export interface ProviderInfo {
  label: string
  defaultModel: string
  models: string[]
  needsKey: boolean
  keyUrl: string
  keyLinkLabel: string
  cost: 'Paid' | 'Free tier' | 'Free'
  costNote: string
  privacyNote: string
}

export const PROVIDERS: Record<ProviderId, ProviderInfo> = {
  ollama: {
    label: 'Local model (Ollama)',
    defaultModel: 'llama3.2',
    models: ['llama3.2', 'qwen2.5', 'gemma2'],
    needsKey: false,
    keyUrl: 'https://ollama.com/download',
    keyLinkLabel: 'Install Ollama',
    cost: 'Free',
    costNote: 'Runs on your own computer. No account and no key, but it needs a reasonably capable machine and answers can be slower or weaker.',
    privacyNote: 'Nothing leaves your device. Your browser must be allowed to talk to Ollama: start it with the OLLAMA_ORIGINS setting that includes this app\'s address.',
  },
  gemini: {
    label: 'Google Gemini',
    defaultModel: 'gemini-3.7-flash',
    models: ['gemini-3.7-flash', 'gemini-3.6-flash'],
    needsKey: true,
    keyUrl: 'https://aistudio.google.com/apikey',
    keyLinkLabel: 'Get a Gemini key',
    cost: 'Free tier',
    costNote: 'Has a free tier with lower rate limits, and a paid tier with higher limits.',
    privacyNote: 'On the free tier, Google may use your prompts and responses to improve its products. The paid tier does not.',
  },
  anthropic: {
    label: 'Claude (Anthropic)',
    defaultModel: 'claude-haiku-5-5',
    models: ['claude-haiku-5-5', 'claude-sonnet-5-5'],
    needsKey: true,
    keyUrl: 'https://platform.claude.com/settings/keys',
    keyLinkLabel: 'Get a Claude key',
    cost: 'Paid',
    costNote: 'Prepaid credits, $5 minimum. There is no ongoing free tier; some new accounts get a small starter credit.',
    privacyNote: 'Your questions and the lesson text are sent to Anthropic. Read their privacy policy before you decide.',
  },
  openai: {
    label: 'OpenAI',
    defaultModel: 'gpt-4o-mini',
    models: ['gpt-4o-mini', 'gpt-4o'],
    needsKey: true,
    keyUrl: 'https://platform.openai.com/api-keys',
    keyLinkLabel: 'Get an OpenAI key',
    cost: 'Paid',
    costNote: 'Prepaid credits, $5 minimum. API use is billed separately from any ChatGPT subscription.',
    privacyNote: 'Your questions and the lesson text are sent to OpenAI. Read their privacy policy before you decide.',
  },
}

/** Shown by default. Local models live under Advanced because they need extra setup. */
export const MAIN_PROVIDERS: ProviderId[] = ['gemini', 'anthropic', 'openai']
export const PROVIDER_ORDER: ProviderId[] = ['gemini', 'anthropic', 'openai', 'ollama']

/** True when the tutor is switched on and has what it needs to answer. */
export function aiReady(ai: AISettings): boolean {
  if (!ai.enabled) return false
  return ai.provider === 'ollama' ? true : !!ai.apiKey.trim()
}

export function errMsg(e: unknown): string {
  return e instanceof Error ? e.message : String(e)
}

/** Turns provider errors into plain language an average person can act on. */
async function readError(res: Response, label: string): Promise<string> {
  const text = await res.text()
  let detail = ''
  try {
    const data = JSON.parse(text)
    const m = data?.error?.message ?? data?.error ?? data?.message
    if (m) detail = typeof m === 'string' ? m : JSON.stringify(m)
  } catch {
    detail = text.slice(0, 200)
  }
  if (res.status === 401 || res.status === 403)
    return `${label} did not accept your key. Check that you copied all of it, with no spaces, and that it is turned on.`
  if (res.status === 429)
    return 'Too many requests right now, or your free allowance is used up. Wait a minute and try again.'
  if (res.status === 402) return `${label} says your account has no credit left. Add credit on their website.`
  if (res.status === 404 || (res.status === 400 && /model/i.test(detail)))
    return 'The built-in model name may be out of date. Open Settings, then AI tutor, then Advanced, and pick another model.'
  if (res.status >= 500) return `${label} is having trouble right now. Try again in a little while.`
  return detail || `Something went wrong (code ${res.status}).`
}

interface CallOptions {
  system?: string
  maxTokens?: number
}

/** One round trip to the chosen provider, called straight from the browser. */
export async function complete(ai: AISettings, messages: ChatMessage[], opts: CallOptions = {}): Promise<string> {
  const info = PROVIDERS[ai.provider]
  const key = ai.apiKey.trim()
  if (info.needsKey && !key) throw new Error('Add your API key in Settings to use the tutor.')
  const model = ai.model.trim() || info.defaultModel
  const maxTokens = opts.maxTokens ?? 1500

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
    body = { model, messages: [...(opts.system ? [{ role: 'system', content: opts.system }] : []), ...messages] }
  } else if (ai.provider === 'gemini') {
    url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`
    headers = { ...headers, 'x-goog-api-key': key }
    body = {
      ...(opts.system ? { systemInstruction: { parts: [{ text: opts.system }] } } : {}),
      contents: messages.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
      generationConfig: { maxOutputTokens: Math.max(maxTokens, 1500) },
    }
  } else {
    const base = (ai.baseUrl.trim() || 'http://localhost:11434').replace(/\/$/, '')
    url = `${base}/api/chat`
    body = {
      model,
      stream: false,
      messages: [...(opts.system ? [{ role: 'system', content: opts.system }] : []), ...messages],
    }
  }

  let res: Response
  try {
    res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) })
  } catch {
    throw new Error(
      ai.provider === 'ollama'
        ? 'Could not reach Ollama. Check that it is running and that OLLAMA_ORIGINS allows this app.'
        : `Could not reach ${info.label}. Check your connection and try again.`,
    )
  }
  if (!res.ok) throw new Error(await readError(res, info.label))
  const data = await res.json()

  let text = ''
  if (ai.provider === 'anthropic') {
    text = (data.content ?? []).filter((b: { type: string }) => b.type === 'text').map((b: { text: string }) => b.text).join('')
  } else if (ai.provider === 'openai') {
    text = data.choices?.[0]?.message?.content ?? ''
  } else if (ai.provider === 'gemini') {
    text = (data.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? '').join('')
  } else {
    text = data.message?.content ?? ''
  }
  if (!text.trim()) throw new Error('The model returned an empty reply. Try again.')
  return text
}

export async function testConnection(ai: AISettings): Promise<void> {
  await complete(ai, [{ role: 'user', content: 'Reply with the single word OK.' }], { maxTokens: 50 })
}

/* ---------- tutor ---------- */

const LEVEL: Record<StageId, string> = {
  elementary: 'a child aged 6 to 11: very simple words, short sentences, friendly concrete examples',
  middle: 'a student aged 12 to 14: clear language, relatable examples, define new terms',
  high: 'a student aged 15 to 18: precise language and real-world applications',
  college: 'an adult general learner who is not specialising in math or engineering: plain-spoken and practical',
}

export function tutorReply(
  ai: AISettings,
  history: ChatMessage[],
  ctx: { subject: string; topic: string; stage: StageId; lesson: string },
) {
  const system = `You are a friendly tutor helping a learner with "${ctx.topic}" in ${ctx.subject}. Speak to ${LEVEL[ctx.stage]}. Keep replies under 150 words unless asked for more. Prefer guiding the learner toward the answer, and end with a short check question when it helps. Write math in plain text, never LaTeX. Do not use tables or emoji. If you are unsure of something, say so.

The lesson they are reading:
${ctx.lesson.slice(0, 5000) || '(not available)'}`
  return complete(ai, history.slice(-12), { system, maxTokens: 1200 })
}

import { useEffect, useRef, useState } from 'react'
import { Send, Sparkles, X } from 'lucide-react'
import { errMsg, tutorReply } from '../lib/ai'
import { get, set } from '../lib/storage'
import { useApp } from '../store/AppContext'
import type { TutorTopic } from '../store/TutorContext'
import type { ChatMessage } from '../types'
import { Notice } from './ui'

const STARTERS = ['Explain this simply', 'Give me an example', 'Quiz me on this']

export function Tutor({ topic, onClose }: { topic: TutorTopic; onClose: () => void }) {
  const { state } = useApp()
  const { topicId, topicTitle, subjectName, stage, lesson } = topic
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMessages([])
    void get<ChatMessage[]>(`chat:${topicId}`).then((m) => m && setMessages(m))
  }, [topicId])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, busy])

  const send = async (raw: string) => {
    const text = raw.trim()
    if (!text || busy) return
    const history: ChatMessage[] = [...messages, { role: 'user', content: text }]
    setMessages(history)
    setInput('')
    setError('')
    setBusy(true)
    try {
      const reply = await tutorReply(state.ai, history, { subject: subjectName, topic: topicTitle, stage, lesson })
      const done: ChatMessage[] = [...history, { role: 'assistant', content: reply }]
      setMessages(done)
      void set(`chat:${topicId}`, done)
    } catch (e) {
      setError(errMsg(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section
      aria-label="Tutor"
      className="flex h-[28rem] max-h-[calc(100vh-9rem)] w-96 max-w-[calc(100vw-2rem)] origin-bottom-right animate-pop flex-col overflow-hidden rounded-xl border border-line bg-paper shadow-xl"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <Sparkles className="h-4 w-4 text-muted" />
        <div className="min-w-0 flex-1">
          <div className="text-sm font-bold">Tutor</div>
          <div className="truncate text-xs text-muted">{topicTitle}</div>
        </div>
        <button className="cursor-pointer rounded-md p-1.5 hover:bg-hover" onClick={onClose} aria-label="Close tutor">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {messages.length === 0 && (
          <div className="space-y-3">
            <p className="text-sm text-muted">Ask anything about this topic. If something is unclear, say so and I will explain it another way.</p>
            <div className="flex flex-wrap gap-2">
              {STARTERS.map((s) => (
                <button
                  key={s}
                  onClick={() => void send(s)}
                  className="cursor-pointer rounded-full border border-line px-3 py-1 text-xs transition-colors hover:bg-hover"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`animate-fade-up text-sm leading-relaxed ${m.role === 'user' ? 'ml-8 rounded-md bg-callout p-3' : 'whitespace-pre-wrap'}`}>
            {m.content}
          </div>
        ))}
        {busy && <div className="animate-pulse text-sm text-muted">Thinking…</div>}
        {error && <Notice>{error}</Notice>}
        <div ref={endRef} />
      </div>

      <form
        className="flex items-end gap-2 border-t border-line p-3"
        onSubmit={(e) => {
          e.preventDefault()
          void send(input)
        }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              void send(input)
            }
          }}
          rows={2}
          placeholder="Ask a question"
          className="flex-1 resize-none rounded-md border border-line bg-transparent p-2 text-sm outline-none transition-colors focus:border-ink"
        />
        <button
          type="submit"
          disabled={!input.trim() || busy}
          className="cursor-pointer rounded-md bg-ink p-2.5 text-paper transition-opacity hover:opacity-85 disabled:opacity-40"
          aria-label="Send"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </section>
  )
}

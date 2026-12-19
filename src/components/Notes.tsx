import { useEffect, useRef, useState } from 'react'
import { getNote, saveNote } from '../lib/notes'

/** Private notes for one topic. Saved on this device only, never synced. */
export function Notes({ topicId }: { topicId: string }) {
  const [text, setText] = useState('')
  const [loaded, setLoaded] = useState(false)
  const [state, setState] = useState<'idle' | 'saving' | 'saved'>('idle')
  const dirty = useRef(false)
  const latest = useRef('')

  useEffect(() => {
    let on = true
    void getNote(topicId).then((t) => {
      if (!on) return
      setText(t)
      latest.current = t
      setLoaded(true)
    })
    return () => {
      on = false
    }
  }, [topicId])

  useEffect(() => {
    if (!dirty.current) return
    setState('saving')
    const t = setTimeout(() => {
      void saveNote(topicId, text).then(() => {
        dirty.current = false
        setState('saved')
      })
    }, 500)
    return () => clearTimeout(t)
  }, [text, topicId])

  // do not lose a note typed in the last half second
  useEffect(
    () => () => {
      if (dirty.current) void saveNote(topicId, latest.current)
    },
    [topicId],
  )

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <h2 className="font-head text-lg font-bold">Your notes</h2>
        <span className="text-xs text-muted">
          {state === 'saving' ? 'Saving…' : state === 'saved' ? 'Saved on this device' : 'Private, stays on this device'}
        </span>
      </div>
      <textarea
        value={text}
        disabled={!loaded}
        onChange={(e) => {
          dirty.current = true
          latest.current = e.target.value
          setText(e.target.value)
        }}
        rows={5}
        placeholder="Write what matters to you: questions, examples, things to remember"
        className="w-full resize-y rounded-md border border-line bg-transparent p-3 leading-relaxed outline-none transition-colors focus:border-ink"
      />
    </div>
  )
}

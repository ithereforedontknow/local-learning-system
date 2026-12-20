import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { StageId } from '../types'

export interface TutorTopic {
  topicId: string
  topicTitle: string
  subjectName: string
  stage: StageId
  lesson: string
}

interface Ctx {
  topic: TutorTopic | null
  setTopic: (t: TutorTopic | null) => void
}

const TutorCtx = createContext<Ctx>({ topic: null, setTopic: () => {} })

export function TutorProvider({ children }: { children: ReactNode }) {
  const [topic, setTopic] = useState<TutorTopic | null>(null)
  return <TutorCtx.Provider value={{ topic, setTopic }}>{children}</TutorCtx.Provider>
}

export const useTutorTopic = () => useContext(TutorCtx).topic

/** A topic page calls this so the floating tutor knows what the learner is reading. */
export function useRegisterTutor(t: TutorTopic | null) {
  const { setTopic } = useContext(TutorCtx)
  const id = t?.topicId
  const lesson = t?.lesson
  useEffect(() => {
    setTopic(t)
    return () => setTopic(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, lesson, setTopic])
}

import { useState } from 'react'
import { Check, ChevronDown, ChevronRight, ClipboardCheck, Lock } from 'lucide-react'
import { subjectIcon } from '../components/icons'
import { Button, ProgressBar, StagePicker } from '../components/ui'
import { STAGES, STAGE_IDS, getSubject, stageLabel, topicsFor } from '../data/curriculum'
import { accentFor } from '../lib/accent'
import { hasContent } from '../lib/content'
import { enroll, isReview, isUnlocked, levelInfo, nextTopic, setStartStage, stageCounts, subjectXp } from '../lib/progress'
import { useApp } from '../store/AppContext'

export function SubjectView({ subjectId }: { subjectId: string }) {
  const { state, go, update } = useApp()
  const subject = getSubject(subjectId)
  const sp = state.subjects[subjectId]
  const [openStages, setOpenStages] = useState<Record<string, boolean>>({})
  const [changing, setChanging] = useState(false)

  if (!subject) return <p className="text-muted">That subject does not exist.</p>
  const Icon = subjectIcon(subject.icon)
  const accent = accentFor(subjectId)

  if (!sp && !hasContent(subjectId)) {
    return (
      <div>
        <h1 className="flex items-center gap-3 font-head text-4xl font-bold tracking-tight">
          <Icon className="h-8 w-8 text-muted" /> {subject.name}
        </h1>
        <p className="mt-2 text-muted">{subject.blurb}</p>
        <p className="mt-6 text-muted">Lessons for this subject are coming soon.</p>
      </div>
    )
  }

  if (!sp) {
    return (
      <div>
        <h1 className="flex items-center gap-3 font-head text-4xl font-bold tracking-tight">
          <Icon className="h-8 w-8 text-muted" /> {subject.name}
        </h1>
        <p className="mt-2 text-muted">{subject.blurb}</p>
        <Button className="mt-6" variant="primary" onClick={() => update((s) => enroll(s, subjectId))}>
          Add this subject
        </Button>
      </div>
    )
  }

  if (!sp.startStage) {
    return (
      <div>
        <h1 className="flex items-center gap-3 font-head text-4xl font-bold tracking-tight">
          <Icon className="h-8 w-8 text-muted" /> {subject.name}
        </h1>
        <p className="mt-2 text-muted">{subject.blurb}</p>
        <div className="mt-10 rounded-md border border-line p-6">
          <h2 className="font-head text-xl font-bold">Where should we start?</h2>
          <p className="mt-1 text-sm text-muted">A short placement test finds your level, or you can choose it yourself.</p>
          <Button className="mt-4" variant="primary" onClick={() => go({ name: 'placement', subjectId })}>
            <ClipboardCheck className="h-4 w-4" /> Take the placement test
          </Button>
          <div className="mt-6 text-sm text-muted">Or start from:</div>
          <div className="mt-2">
            <StagePicker value={null} onChange={(st) => update((s) => setStartStage(s, subjectId, st))} />
          </div>
        </div>
      </div>
    )
  }

  const topics = topicsFor(subjectId)
  const { level, into, size } = levelInfo(subjectXp(sp), state.prefs.xpPerLevel)
  const next = nextTopic(subjectId, sp)
  const startIdx = STAGE_IDS.indexOf(sp.startStage)

  return (
    <div>
      <h1 className="flex items-center gap-3 font-head text-4xl font-bold tracking-tight">
        <Icon className="h-8 w-8" style={{ color: accent }} /> {subject.name}
      </h1>
      <p className="mt-2 text-muted">{subject.blurb}</p>

      <div className="mt-8 rounded-md border border-line p-4">
        <div className="flex items-baseline justify-between text-sm">
          <span className="font-bold">Level {level}</span>
          <span className="text-muted">
            {into} / {size} XP
          </span>
        </div>
        <ProgressBar value={(into / size) * 100} color={accent} className="mt-2" />
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {next ? (
            <Button variant="primary" onClick={() => go({ name: 'topic', subjectId, topicId: next.id })}>
              Continue: {next.title}
            </Button>
          ) : (
            <span className="text-sm text-muted">Every topic complete. Well done.</span>
          )}
          <Button variant="ghost" onClick={() => setChanging((c) => !c)}>
            Starting at {stageLabel(sp.startStage)}
          </Button>
          <Button variant="ghost" onClick={() => go({ name: 'placement', subjectId })}>
            Retake test
          </Button>
        </div>
        {changing && (
          <div className="mt-4 animate-fade-in">
            <StagePicker
              value={sp.startStage}
              onChange={(st) => {
                update((s) => setStartStage(s, subjectId, st))
                setChanging(false)
              }}
            />
          </div>
        )}
      </div>

      <div className="mt-10 space-y-8">
        {STAGES.map((stage, si) => {
          const counts = stageCounts(subjectId, sp, stage.id)
          const review = si < startIdx
          const open = openStages[stage.id] ?? !review
          return (
            <section key={stage.id}>
              <button
                className="flex w-full cursor-pointer items-center gap-2 text-left"
                onClick={() => setOpenStages((o) => ({ ...o, [stage.id]: !open }))}
              >
                {open ? <ChevronDown className="h-4 w-4 text-muted" /> : <ChevronRight className="h-4 w-4 text-muted" />}
                <h2 className="font-head text-xl font-bold">{stage.label}</h2>
                <span className="text-sm text-muted">
                  {counts.done}/{counts.total}
                  {review ? ' · review' : ''}
                </span>
              </button>
              {open && (
                <ul className="relative mt-3 animate-fade-in">
                  <span aria-hidden className="absolute bottom-4 left-[21px] top-4 w-0.5 rounded bg-line" />
                  {topics
                    .filter((t) => t.stage === stage.id)
                    .map((t) => {
                      const tp = sp.topics[t.id]
                      const unlocked = isUnlocked(sp, t)
                      const done = tp?.status === 'done'
                      const current = next?.id === t.id
                      return (
                        <li key={t.id} className="relative">
                          <button
                            disabled={!unlocked}
                            onClick={() => go({ name: 'topic', subjectId, topicId: t.id })}
                            className="flex w-full cursor-pointer items-center gap-4 rounded-md px-2 py-2 text-left transition-colors duration-150 hover:bg-hover disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-transparent"
                          >
                            <span
                              className={`relative z-10 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full border-2 bg-paper transition-colors ${current ? 'animate-soft-pulse' : ''}`}
                              style={done || current ? { borderColor: accent, background: done ? accent : 'var(--paper)' } : { borderColor: 'var(--line)' }}
                            >
                              {done ? <Check className="h-3.5 w-3.5" style={{ color: 'var(--paper)' }} /> : unlocked ? current ? <span className="h-2 w-2 rounded-full" style={{ background: accent }} /> : null : <Lock className="h-3 w-3 text-muted" />}
                            </span>
                            <span className={`flex-1 ${done ? 'text-muted' : current ? 'font-bold' : ''}`}>{t.title}</span>
                            {isReview(sp, t) && !done && <span className="text-xs text-muted">review</span>}
                            {done && <span className="text-xs text-muted">{Math.round(tp.bestScore * 100)}%</span>}
                          </button>
                        </li>
                      )
                    })}
                </ul>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}

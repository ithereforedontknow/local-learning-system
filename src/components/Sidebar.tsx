import { Cloud, Home, Layers, StickyNote, Settings } from 'lucide-react'
import { SUBJECTS } from '../data/curriculum'
import { dueCardIds, levelInfo, subjectXp } from '../lib/progress'
import { useApp } from '../store/AppContext'
import type { View } from '../types'
import { subjectIcon } from './icons'

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, view, go, sync } = useApp()
  const enrolled = SUBJECTS.filter((s) => state.subjects[s.id])
  const due = dueCardIds(state).length

  const nav = (v: View) => {
    go(v)
    onClose()
  }
  const row = (active: boolean) =>
    `flex w-full cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left text-sm transition-colors duration-150 ${
      active ? 'bg-hover font-bold' : 'hover:bg-hover'
    }`

  const activeSubject =
    view.name === 'subject' ? view.id : view.name === 'topic' || view.name === 'placement' ? view.subjectId : null

  return (
    <>
      {open && <div className="fixed inset-0 z-30 animate-fade-in bg-black/30 md:hidden" onClick={onClose} />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-sidebar p-3 transition-transform duration-200 md:sticky md:top-0 md:h-screen md:shrink-0 md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-4 flex items-center gap-2.5 px-2.5 py-1.5">
          <div className="flex h-6 w-6 items-center justify-center rounded bg-ink font-head text-xs font-bold text-paper">
            {(state.profile?.name ?? 'L').slice(0, 1).toUpperCase()}
          </div>
          <div className="truncate font-head text-sm font-bold">{state.profile?.name ?? 'Lumen'}</div>
        </div>

        <button className={row(view.name === 'home')} onClick={() => nav({ name: 'home' })}>
          <Home className="h-4 w-4 text-muted" /> Home
        </button>
        <button className={row(view.name === 'review')} onClick={() => nav({ name: 'review' })}>
          <Layers className="h-4 w-4 text-muted" />
          <span className="flex-1">Review</span>
          {due > 0 && <span className="rounded-full bg-ink px-1.5 text-xs text-paper">{due}</span>}
        </button>
        <button className={row(view.name === 'notes')} onClick={() => nav({ name: 'notes' })}>
          <StickyNote className="h-4 w-4 text-muted" /> Notes
        </button>

        <div className="mb-1 mt-5 px-2.5 font-head text-xs font-bold uppercase tracking-wide text-muted">Subjects</div>
        <nav className="-mx-1 flex-1 space-y-0.5 overflow-y-auto px-1">
          {enrolled.length === 0 && <div className="px-2.5 py-1.5 text-sm text-muted">Nothing yet. Add one from Home.</div>}
          {enrolled.map((s) => {
            const Icon = subjectIcon(s.icon)
            const { level } = levelInfo(subjectXp(state.subjects[s.id]))
            return (
              <button key={s.id} className={row(activeSubject === s.id)} onClick={() => nav({ name: 'subject', id: s.id })}>
                <Icon className="h-4 w-4 shrink-0 text-muted" />
                <span className="flex-1 truncate">{s.name}</span>
                <span className="text-xs text-muted">Lv {level}</span>
              </button>
            )
          })}
        </nav>

        <div className="mt-3 space-y-0.5 border-t border-line pt-3">
          {sync.configured && sync.user && (
            <div className="flex items-center gap-2.5 px-2.5 py-1 text-xs text-muted">
              <Cloud className="h-3.5 w-3.5" />
              <span className="truncate">
                {sync.status.kind === 'syncing' ? 'Syncing…' : sync.status.kind === 'error' ? 'Sync problem' : `Synced as ${sync.user}`}
              </span>
            </div>
          )}
          <button className={row(view.name === 'settings')} onClick={() => nav({ name: 'settings' })}>
            <Settings className="h-4 w-4 text-muted" /> Settings
          </button>
        </div>
      </aside>
    </>
  )
}

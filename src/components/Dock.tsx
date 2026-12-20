import { BookOpen, Home, Layers, Settings, StickyNote } from 'lucide-react'
import { dueCardIds } from '../lib/progress'
import { useApp } from '../store/AppContext'
import type { View } from '../types'

/** Mobile-only bottom navigation. The sidebar takes over from md upwards. */
export function Dock() {
  const { state, view, go } = useApp()
  const due = dueCardIds(state).length
  const inLearning = view.name === 'subject' || view.name === 'topic' || view.name === 'placement'

  const item = (label: string, Icon: typeof Home, active: boolean, to: View, badge = 0) => (
    <button
      key={label}
      onClick={() => go(to)}
      aria-current={active ? 'page' : undefined}
      className={`relative flex flex-1 cursor-pointer flex-col items-center gap-0.5 rounded-lg py-1.5 text-xs transition-colors duration-150 ${
        active ? 'bg-hover font-bold text-ink' : 'text-muted'
      }`}
    >
      <Icon className="h-5 w-5" />
      {label}
      {badge > 0 && (
        <span className="absolute right-[22%] top-0.5 rounded-full bg-ink px-1.5 text-[10px] leading-4 text-paper">{badge}</span>
      )}
    </button>
  )

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-3 bottom-3 z-40 flex gap-1 rounded-2xl border border-line bg-paper/95 p-1.5 shadow-lg backdrop-blur md:hidden"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      {item('Home', Home, view.name === 'home', { name: 'home' })}
      {item('Learn', BookOpen, inLearning, { name: 'home' })}
      {item('Review', Layers, view.name === 'review', { name: 'review' }, due)}
      {item('Notes', StickyNote, view.name === 'notes', { name: 'notes' })}
      {item('Settings', Settings, view.name === 'settings', { name: 'settings' })}
    </nav>
  )
}

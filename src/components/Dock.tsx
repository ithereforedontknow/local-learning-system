import { useRef } from 'react'
import { Home, Layers, Search, Settings, StickyNote } from 'lucide-react'
import { OPEN_SEARCH } from './Search'
import { dueCardIds } from '../lib/progress'
import { useApp } from '../store/AppContext'
import type { View } from '../types'

type Item = { label: string; Icon: typeof Home; to?: View; badge?: number }

/** Mobile-only bottom navigation. The sidebar takes over from md upwards. */
export function Dock() {
  const { state, view, go } = useApp()
  const due = dueCardIds(state).length

  const items: Item[] = [
    { label: 'Home', Icon: Home, to: { name: 'home' } },
    { label: 'Review', Icon: Layers, to: { name: 'review' }, badge: due },
    { label: 'Search', Icon: Search },
    { label: 'Notes', Icon: StickyNote, to: { name: 'notes' } },
    { label: 'Settings', Icon: Settings, to: { name: 'settings' } },
  ]
  const active = items.findIndex((i) => i.to && i.to.name === view.name)

  // Keep the pill where it was when no tab is active (e.g. inside a lesson),
  // so it slides back in from there instead of popping up.
  const last = useRef(0)
  if (active >= 0) last.current = active

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-line bg-paper/95 p-1.5 shadow-lg backdrop-blur md:hidden"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="relative grid grid-cols-5">
        {/* the sliding highlight */}
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 w-1/5 rounded-lg bg-hover transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.34,1.35,0.64,1)]"
          style={{ transform: `translateX(${last.current * 100}%)`, opacity: active >= 0 ? 1 : 0 }}
        />
        {items.map(({ label, Icon, to, badge }, i) => (
          <button
            key={label}
            onClick={() => (to ? go(to) : window.dispatchEvent(new Event(OPEN_SEARCH)))}
            aria-current={i === active ? 'page' : undefined}
            className={`relative flex cursor-pointer flex-col items-center gap-0.5 py-1.5 text-xs transition-colors duration-200 ${
              i === active ? 'font-bold text-ink' : 'text-muted'
            }`}
          >
            <Icon className="h-5 w-5" />
            {label}
            {!!badge && (
              <span className="absolute right-[22%] top-0.5 rounded-full bg-ink px-1.5 text-[10px] leading-4 text-paper">{badge}</span>
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}

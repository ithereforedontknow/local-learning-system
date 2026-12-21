import { Check } from 'lucide-react'

/** Learn, Recall, Quiz as a real step indicator. */
export function Stepper({ steps, current, accent, onPick }: { steps: string[]; current: number; accent: string; onPick?: (i: number) => void }) {
  return (
    <ol className="mb-8 flex items-center" aria-label="Progress through this topic">
      {steps.map((label, i) => {
        const done = i < current
        const on = i === current
        return (
          <li key={label} className="flex flex-1 items-center last:flex-none" aria-current={on ? 'step' : undefined}>
            <button
              disabled={!onPick || i > current}
              onClick={() => onPick?.(i)}
              className="flex cursor-pointer items-center gap-2 disabled:cursor-default"
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-all duration-300"
                style={on || done ? { background: accent, borderColor: accent, color: 'var(--paper)' } : { borderColor: 'var(--line)', color: 'var(--muted)' }}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span className={`text-sm ${on ? 'font-bold' : 'text-muted'}`}>{label}</span>
            </button>
            {i < steps.length - 1 && (
              <span className="mx-3 h-0.5 flex-1 rounded bg-line">
                <span className="block h-full rounded transition-all duration-500" style={{ width: done ? '100%' : '0%', background: accent }} />
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}

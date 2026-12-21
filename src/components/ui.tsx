import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Loader2, TriangleAlert } from 'lucide-react'
import { STAGES } from '../data/curriculum'
import type { StageId } from '../types'

type Variant = 'primary' | 'outline' | 'ghost'

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-paper hover:opacity-85',
  outline: 'border border-line hover:bg-hover',
  ghost: 'hover:bg-hover',
}

export function Button({
  variant = 'outline',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      {...props}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-md px-3.5 py-1.5 text-sm transition-all duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
    />
  )
}

export function ProgressBar({ value, className = '', color }: { value: number; className?: string; color?: string }) {
  return (
    <div className={`h-1.5 overflow-hidden rounded-full bg-line ${className}`} role="progressbar" aria-label="Progress" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-ink/75 transition-[width] duration-500 ease-out" style={{ width: `${Math.min(100, Math.max(0, value))}%`, ...(color ? { background: color } : {}) }} />
    </div>
  )
}

export function Spinner({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted animate-fade-in">
      <Loader2 className="h-4 w-4 animate-spin" />
      {label}
    </div>
  )
}

export function Notice({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-md bg-callout p-4 text-sm animate-fade-in">
      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
      <div className="flex-1 space-y-2">
        <div>{children}</div>
        {action}
      </div>
    </div>
  )
}

export function PageTitle({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <header className="mb-8">
      <h1 className="font-head text-4xl font-bold tracking-tight">{children}</h1>
      {sub && <p className="mt-2 text-muted">{sub}</p>}
    </header>
  )
}

export function StagePicker({ value, onChange }: { value: StageId | null; onChange: (s: StageId) => void }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {STAGES.map((s) => (
        <button
          key={s.id}
          onClick={() => onChange(s.id)}
          className={`cursor-pointer rounded-md border p-3 text-left transition-colors duration-150 ${
            value === s.id ? 'border-ink bg-hover' : 'border-line hover:bg-hover'
          }`}
        >
          <div className="font-head text-sm font-bold">{s.label}</div>
          <div className="text-xs text-muted">{s.blurb}</div>
        </button>
      ))}
    </div>
  )
}

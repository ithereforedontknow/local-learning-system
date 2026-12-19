import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { subjectIcon } from '../components/icons'
import { Button } from '../components/ui'
import { SUBJECTS } from '../data/curriculum'
import { hasContent } from '../lib/content'
import { enroll } from '../lib/progress'
import { useApp } from '../store/AppContext'

export function Onboarding() {
  const { update, go } = useApp()
  const [step, setStep] = useState<'name' | 'subjects'>('name')
  const [name, setName] = useState('')
  const [picked, setPicked] = useState<string[]>([])

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const finish = () => {
    update((s) => picked.reduce(enroll, { ...s, profile: { name: name.trim(), createdAt: Date.now() } }))
    go({ name: 'home' })
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-12">
      {step === 'name' ? (
        <div key="name" className="animate-fade-up">
          <h1 className="font-head text-5xl font-bold tracking-tight">Lumen</h1>
          <p className="mt-3 max-w-md text-lg text-muted">
            A quiet place to learn the essentials, from elementary to college, at your own pace. Your progress stays on this device.
          </p>
          <form
            className="mt-10 space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              if (name.trim()) setStep('subjects')
            }}
          >
            <label className="block text-sm text-muted" htmlFor="name">
              What should we call you?
            </label>
            <input
              id="name"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full max-w-sm rounded-md border border-line bg-transparent px-3 py-2 outline-none transition-colors focus:border-ink"
            />
            <div>
              <Button variant="primary" type="submit" disabled={!name.trim()}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      ) : (
        <div key="subjects" className="animate-fade-up">
          <h1 className="font-head text-4xl font-bold tracking-tight">What do you want to learn?</h1>
          <p className="mt-2 text-muted">Pick any subjects. More are on the way, and you can add them later.</p>
          <div className="mt-8 grid gap-2 sm:grid-cols-2">
            {SUBJECTS.filter((s) => hasContent(s.id)).map((s) => {
              const Icon = subjectIcon(s.icon)
              const on = picked.includes(s.id)
              return (
                <button
                  key={s.id}
                  onClick={() => toggle(s.id)}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border p-3 text-left transition-colors duration-150 ${
                    on ? 'border-ink bg-hover' : 'border-line hover:bg-hover'
                  }`}
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
                  <div className="flex-1">
                    <div className="font-head text-sm font-bold">{s.name}</div>
                    <div className="text-xs text-muted">{s.blurb}</div>
                  </div>
                  {on && <Check className="h-4 w-4 animate-fade-in" />}
                </button>
              )
            })}
          </div>
          <div className="mt-8 flex items-center gap-3">
            <Button variant="ghost" onClick={() => setStep('name')}>
              Back
            </Button>
            <Button variant="primary" onClick={finish}>
              {picked.length ? `Start with ${picked.length} subject${picked.length > 1 ? 's' : ''}` : 'Skip for now'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

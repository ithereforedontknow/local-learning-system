import { AlertTriangle, Lightbulb, Pin } from 'lucide-react'
import type { ReactNode } from 'react'

/* A deliberately small Markdown renderer: headings, lists, quotes, code, bold/italic/inline code. */

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g
  let last = 0
  let n = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const t = m[0]
    if (t.startsWith('**')) out.push(<strong key={n++}>{t.slice(2, -2)}</strong>)
    else if (t.startsWith('`'))
      out.push(
        <code key={n++} className="rounded bg-callout px-1.5 py-0.5 font-mono text-[0.85em]">
          {t.slice(1, -1)}
        </code>,
      )
    else out.push(<em key={n++}>{t.slice(1, -1)}</em>)
    last = m.index + t.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

const isBullet = (l: string) => /^\s*[-*]\s+/.test(l)
const isNumbered = (l: string) => /^\s*\d+[.)]\s+/.test(l)
const isBlockStart = (l: string) => /^(#{1,4}\s|```|>)/.test(l) || isBullet(l) || isNumbered(l)

const CALLOUTS: Record<string, { icon: typeof Lightbulb; tone: string }> = {
  example: { icon: Lightbulb, tone: 'bg-callout' },
  'worked example': { icon: Lightbulb, tone: 'bg-callout' },
  'watch out for': { icon: AlertTriangle, tone: 'border border-line' },
  remember: { icon: Pin, tone: 'bg-callout' },
}

/** Lessons are plain Markdown. Sections named Example, Watch out for and Remember get their own box. */
export function Markdown({ source }: { source: string }) {
  const parts = source.replace(/\r\n/g, '\n').split(/^(?=## )/m)
  return (
    <div>
      {parts.map((part, i) => {
        const name = /^## (.*)$/m.exec(part)?.[1]?.trim().toLowerCase()
        const kind = part.startsWith('## ') && name ? CALLOUTS[name] : undefined
        if (!kind) return <Blocks key={i} source={part} />
        const Icon = kind.icon
        return (
          <div key={i} className={`my-8 rounded-lg p-5 ${kind.tone}`}>
            <div className="mb-1 flex items-center gap-2 font-head text-lg font-bold">
              <Icon className="h-4 w-4 text-muted" />
              {part.split('\n')[0].replace(/^##\s+/, '')}
            </div>
            <Blocks source={part.split('\n').slice(1).join('\n')} />
          </div>
        )
      })}
    </div>
  )
}

function Blocks({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const out: ReactNode[] = []
  let i = 0
  let k = 0

  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }

    if (line.startsWith('```')) {
      const buf: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++])
      i++
      out.push(
        <pre key={k++} className="my-4 overflow-x-auto rounded-md bg-callout p-4 font-mono text-sm leading-relaxed">
          <code>{buf.join('\n')}</code>
        </pre>,
      )
      continue
    }

    const h = /^(#{1,4})\s+(.*)$/.exec(line)
    if (h) {
      const level = h[1].length
      const cls =
        level === 1
          ? 'mt-8 mb-3 font-head text-3xl font-bold tracking-tight'
          : level === 2
            ? 'mt-8 mb-2 border-b border-line pb-1 font-head text-2xl font-bold tracking-tight'
            : 'mt-6 mb-2 font-head text-lg font-bold'
      out.push(
        <div key={k++} role="heading" aria-level={level} className={cls}>
          {inline(h[2])}
        </div>,
      )
      i++
      continue
    }

    if (isBullet(line) || isNumbered(line)) {
      const ordered = isNumbered(line)
      const items: string[] = []
      while (i < lines.length && (ordered ? isNumbered(lines[i]) : isBullet(lines[i]))) {
        items.push(lines[i].replace(/^\s*(?:[-*]|\d+[.)])\s+/, ''))
        i++
      }
      const Tag = ordered ? 'ol' : 'ul'
      out.push(
        <Tag key={k++} className={`my-3 space-y-1.5 pl-6 ${ordered ? 'list-decimal' : 'list-disc'} marker:text-muted`}>
          {items.map((t, j) => (
            <li key={j} className="pl-1">
              {inline(t)}
            </li>
          ))}
        </Tag>,
      )
      continue
    }

    if (line.startsWith('>')) {
      const buf: string[] = []
      while (i < lines.length && lines[i].startsWith('>')) buf.push(lines[i++].replace(/^>\s?/, ''))
      out.push(
        <blockquote key={k++} className="my-4 border-l-[3px] border-ink pl-4 italic">
          {inline(buf.join(' '))}
        </blockquote>,
      )
      continue
    }

    const buf: string[] = [line]
    i++
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) buf.push(lines[i++])
    out.push(
      <p key={k++} className="my-3 leading-[1.75]">
        {inline(buf.join(' '))}
      </p>,
    )
  }

  return <div className="text-[1.05rem]">{out}</div>
}

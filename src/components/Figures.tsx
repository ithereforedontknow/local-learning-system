import type { ReactNode } from 'react'

/*
 * Small hand-drawn figures for lessons that are easier to see than to read.
 * They use the theme colours, so they look right in every theme.
 */

const ink = 'var(--ink)'
const muted = 'var(--muted)'
const line = 'var(--line)'

function Frame({ caption, children, h = 140 }: { caption: string; children: ReactNode; h?: number }) {
  return (
    <figure className="my-6 rounded-lg border border-line p-4">
      <svg viewBox={`0 0 400 ${h}`} role="img" aria-label={caption} className="mx-auto h-auto w-full max-w-md" fontFamily="inherit" fontSize="14">
        {children}
      </svg>
      <figcaption className="mt-2 text-center text-sm text-muted">{caption}</figcaption>
    </figure>
  )
}

function PlaceValue() {
  const cols = ['Thousands', 'Hundreds', 'Tens', 'Ones']
  const digits = ['3', '4', '8', '2']
  return (
    <Frame caption="3,482 is 3 thousands, 4 hundreds, 8 tens and 2 ones." h={110}>
      {cols.map((c, i) => (
        <g key={c} transform={`translate(${20 + i * 90}, 10)`}>
          <rect width="80" height="90" rx="8" fill="none" stroke={line} strokeWidth="2" />
          <text x="40" y="26" textAnchor="middle" fill={muted} fontSize="12">
            {c}
          </text>
          <text x="40" y="72" textAnchor="middle" fill={ink} fontSize="40" fontWeight="700">
            {digits[i]}
          </text>
        </g>
      ))}
    </Frame>
  )
}

function FractionBar() {
  return (
    <Frame caption="3/8 means 3 of 8 equal parts. 3/8 is smaller than 1/2, which is 4 of the same 8 parts." h={120}>
      <text x="20" y="22" fill={ink} fontWeight="700">3/8</text>
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={20 + i * 45} y="32" width="45" height="30" fill={i < 3 ? 'var(--accent)' : 'none'} fillOpacity={i < 3 ? 0.55 : 1} stroke={ink} strokeWidth="1.5" />
      ))}
      <text x="20" y="92" fill={ink} fontWeight="700">1/2</text>
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={20 + i * 45} y="102" width="45" height="14" fill={i < 4 ? 'var(--accent)' : 'none'} fillOpacity={i < 4 ? 0.55 : 1} stroke={ink} strokeWidth="1.5" />
      ))}
    </Frame>
  )
}

function NumberLine() {
  const xs = (n: number) => 200 + n * 36
  return (
    <Frame caption="Further right is greater. -2 is greater than -5. 3 + (-5) lands on -2." h={110}>
      <line x1="14" y1="55" x2="386" y2="55" stroke={ink} strokeWidth="2" />
      {Array.from({ length: 11 }, (_, i) => i - 5).map((n) => (
        <g key={n}>
          <line x1={xs(n)} y1="48" x2={xs(n)} y2="62" stroke={ink} strokeWidth="2" />
          <text x={xs(n)} y="84" textAnchor="middle" fill={n === 0 ? ink : muted} fontWeight={n === 0 ? 700 : 400}>
            {n}
          </text>
        </g>
      ))}
      <path d={`M ${xs(3)} 40 Q ${(xs(3) + xs(-2)) / 2} 0 ${xs(-2)} 40`} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      <circle cx={xs(3)} cy="55" r="5" fill="var(--accent)" />
      <circle cx={xs(-2)} cy="55" r="5" fill="var(--accent)" />
    </Frame>
  )
}

function RightTriangle() {
  return (
    <Frame caption="3 x 3 + 4 x 4 = 5 x 5, so the longest side is 5." h={150}>
      <polygon points="60,130 300,130 60,30" fill="var(--accent)" fillOpacity="0.15" stroke={ink} strokeWidth="2" />
      <polyline points="60,110 80,110 80,130" fill="none" stroke={ink} strokeWidth="2" />
      <text x="180" y="148" textAnchor="middle" fill={ink}>4</text>
      <text x="44" y="85" textAnchor="middle" fill={ink}>3</text>
      <text x="196" y="72" textAnchor="middle" fill={ink} fontWeight="700">5 (hypotenuse)</text>
    </Frame>
  )
}

function AreaGrid() {
  return (
    <Frame caption="5 by 4 squares: area 20, perimeter 18." h={150}>
      {Array.from({ length: 4 }).flatMap((_, r) =>
        Array.from({ length: 5 }).map((_, c) => (
          <rect key={`${r}${c}`} x={100 + c * 40} y={14 + r * 28} width="40" height="28" fill="var(--accent)" fillOpacity="0.15" stroke={line} strokeWidth="1.5" />
        )),
      )}
      <rect x="100" y="14" width="200" height="112" fill="none" stroke={ink} strokeWidth="2.5" />
      <text x="200" y="146" textAnchor="middle" fill={ink}>5 m</text>
      <text x="84" y="74" textAnchor="end" fill={ink}>4 m</text>
    </Frame>
  )
}

function LinePlot() {
  const x = (n: number) => 60 + n * 40
  const y = (n: number) => 120 - n * 14
  return (
    <Frame caption="y = 2x + 1. The line starts at 1 (the y-intercept) and rises 2 for every 1 step right (the slope)." h={150}>
      <line x1="60" y1="130" x2="360" y2="130" stroke={ink} strokeWidth="1.5" />
      <line x1="60" y1="10" x2="60" y2="130" stroke={ink} strokeWidth="1.5" />
      {[0, 1, 2, 3, 4].map((n) => (
        <text key={n} x={x(n)} y="146" textAnchor="middle" fill={muted} fontSize="12">
          {n}
        </text>
      ))}
      <line x1={x(0)} y1={y(1)} x2={x(4)} y2={y(9)} stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((n) => (
        <circle key={n} cx={x(n)} cy={y(2 * n + 1)} r="4" fill="var(--accent)" />
      ))}
    </Frame>
  )
}

const FIGURES: Record<string, () => ReactNode> = {
  'counting-and-place-value': PlaceValue,
  'fractions-basics': FractionBar,
  'negative-numbers': NumberLine,
  'geometry-essentials': RightTriangle,
  'area-and-volume': AreaGrid,
  'linear-equations': LinePlot,
}

/** Shows the figure for a topic, if it has one. Keyed by the topic slug, the last part of its id. */
export function Figure({ topicId }: { topicId: string }) {
  const slug = topicId.split(':').pop() ?? ''
  const F = FIGURES[slug]
  return F ? <F /> : null
}

import type { FontId } from '../types'

/*
 * Fonts are installed from npm (@fontsource) and served with the app, so
 * reading never sends a request to Google or any other font host.
 */
const KARLA = "'Karla Variable', ui-sans-serif, system-ui, sans-serif"
const INCONSOLATA = "'Inconsolata Variable', ui-monospace, monospace"
const FIRA = "'Fira Sans', ui-sans-serif, system-ui, sans-serif"
const ATKINSON = "'Atkinson Hyperlegible', ui-sans-serif, system-ui, sans-serif"
const GEORGIA = "Georgia, 'Times New Roman', serif"

export interface FontPair {
  id: FontId
  label: string
  note: string
  head: string
  body: string
}

export const FONT_PAIRS: FontPair[] = [
  { id: 'karla', label: 'Karla', note: 'Default. Clean and friendly.', head: KARLA, body: KARLA },
  { id: 'fira', label: 'Fira Sans', note: 'Sturdy and slightly wider.', head: FIRA, body: FIRA },
  { id: 'karla-inconsolata', label: 'Karla + Inconsolata', note: 'Typewriter feel. Tiring for long lessons.', head: KARLA, body: INCONSOLATA },
  { id: 'serif', label: 'Karla + Georgia', note: 'Serif body text for long reading.', head: KARLA, body: GEORGIA },
  { id: 'atkinson', label: 'Atkinson Hyperlegible', note: 'Designed for low vision; every letter is distinct.', head: ATKINSON, body: ATKINSON },
]

export function applyFont(id: FontId): void {
  const pair = FONT_PAIRS.find((f) => f.id === id) ?? FONT_PAIRS[0]
  const root = document.documentElement.style
  root.setProperty('--head', pair.head)
  root.setProperty('--body', pair.body)
}

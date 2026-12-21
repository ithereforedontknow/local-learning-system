import { SUBJECTS } from '../data/curriculum'

/** One quiet colour per subject. oklch keeps the lightness steady, so it reads on light and dark themes alike. */
const HUES = [255, 150, 35, 310, 200, 85, 350, 125, 280]

export function accentFor(subjectId: string): string {
  const i = Math.max(0, SUBJECTS.findIndex((s) => s.id === subjectId))
  return `oklch(0.66 0.13 ${HUES[i % HUES.length]})`
}

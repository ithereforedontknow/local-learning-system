/** Splits text into sentences that are a sensible size for a fill-in-the-blank card. */
export function sentencesOf(text: string): string[] {
  const flat = text.replace(/\s+/g, ' ')
  const found = flat.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? []
  return found.map((s) => s.trim()).filter((s) => s.length >= 40 && s.length <= 300)
}

/** Turns a sentence and one chosen word index into a front (with a blank) and a back. */
export function makeBlank(sentence: string, wordIndex: number): { front: string; back: string } {
  const words = sentence.split(' ')
  const target = words[wordIndex].replace(/^[("'“]+|[)"'”.,;:!?]+$/g, '')
  words[wordIndex] = words[wordIndex].replace(target, '_____')
  return { front: words.join(' '), back: `${target}\n\n${sentence}` }
}

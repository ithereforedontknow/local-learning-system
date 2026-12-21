import { mkdirSync, writeFileSync } from 'node:fs'
import { topicsFor } from '../src/data/curriculum.ts'
const subject = process.argv[2] ?? 'english'
const load = async (st) => (await import(`./${subject === 'math' ? 'math' : subject}-${st}.mjs`)).default
let extra = {}
try { extra = (await import(`./extra-${subject}.mjs`)).default } catch {}
const stages = { elementary: await load('elementary'), middle: await load('middle'), high: await load('high'), college: await load('college') }
const out = `../src/content/${subject}`
mkdirSync(out, { recursive: true })
let errors = 0
const fail = (m) => { console.error('ERROR', m); errors++ }

for (const [stage, data] of Object.entries(stages)) {
  const want = topicsFor(subject).filter((t) => t.stage === stage).map((t) => t.slug)
  for (const s of want) if (!data[s]) fail(`${stage}: missing topic ${s}`)
  for (const s of Object.keys(data)) if (!want.includes(s)) fail(`${stage}: unknown topic ${s}`)
  for (const [slug, t] of Object.entries(data)) {
    if (extra[slug]) t.quiz = [...t.quiz, ...extra[slug]]
    const id = `${stage}/${slug}`
    const words = t.lesson.split(/\s+/).length
    if (words < 150 || words > 650) fail(`${id}: lesson ${words} words`)
    if (!t.lesson.includes('## Remember')) fail(`${id}: no Remember section`)
    if (t.keyPoints.length < 3) fail(`${id}: keyPoints`)
    if (t.quiz.length < 5 || t.quiz.length > 20) fail(`${id}: quiz has ${t.quiz.length} questions`)
    if (t.cards.length < 3) fail(`${id}: cards`)
    t.quiz.forEach((q, i) => {
      if (q.options.length !== 4) fail(`${id} q${i + 1}: ${q.options.length} options`)
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) fail(`${id} q${i + 1}: bad answer`)
      if (new Set(q.options).size !== q.options.length) fail(`${id} q${i + 1}: duplicate options`)
      if (!q.explanation) fail(`${id} q${i + 1}: no explanation`)
    })
    console.log(`${id.padEnd(55)} ${String(words).padStart(4)} words  answers ${t.quiz.map((q) => q.answer).join('')}`)
  }
  writeFileSync(`${out}/${stage}.json`, JSON.stringify(data, null, 1) + '\n')
}
console.log(errors ? `${errors} errors` : 'all ok')
process.exit(errors ? 1 : 0)

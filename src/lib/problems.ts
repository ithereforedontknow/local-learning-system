/*
 * Fresh practice problems for maths topics, made on the device with no AI.
 * Every call gives new numbers, so there is nothing to memorise.
 */

export interface Problem {
  prompt: string
  /** A number, or a fraction written like "3/4". */
  answer: number | string
  /** Shown after a wrong answer. */
  hint: string
  /** When true, a fraction must be in simplest form to count. */
  simplest?: boolean
}

const int = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min
const pick = <T,>(xs: T[]): T => xs[int(0, xs.length - 1)]
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a))
const frac = (n: number, d: number) => {
  const g = gcd(n, d)
  return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`
}
const money = (n: number) => n.toLocaleString('en-US')

type Gen = () => Problem

const GENERATORS: Record<string, Gen[]> = {
  'counting-and-place-value': [
    () => {
      const digits = [int(1, 9), int(0, 9), int(1, 9), int(1, 9)]
      const places = ['thousands', 'hundreds', 'tens', 'ones']
      const mult = [1000, 100, 10, 1]
      const at = int(0, 3)
      const n = Number(digits.join(''))
      return { prompt: `What is the value of the digit ${digits[at]} in the ${places[at]} place of ${money(n)}?`, answer: digits[at] * mult[at], hint: `A digit in the ${places[at]} place is worth ${digits[at]} x ${mult[at]}.` }
    },
  ],
  'addition-and-subtraction': [
    () => {
      const a = int(120, 899)
      const b = int(120, 899)
      return { prompt: `${a} + ${b} = ?`, answer: a + b, hint: 'Add the ones, then the tens, then the hundreds, carrying when a column reaches ten.' }
    },
    () => {
      const a = int(400, 999)
      const b = int(100, a - 50)
      return { prompt: `${a} - ${b} = ?`, answer: a - b, hint: 'Subtract from the ones place, borrowing a ten when the top digit is too small.' }
    },
  ],
  'multiplication-and-division': [
    () => {
      const a = int(12, 49)
      const b = int(3, 9)
      return { prompt: `${a} x ${b} = ?`, answer: a * b, hint: `Split it: ${Math.floor(a / 10) * 10} x ${b} plus ${a % 10} x ${b}.` }
    },
    () => {
      const b = int(3, 12)
      const q = int(4, 25)
      return { prompt: `${b * q} / ${b} = ?`, answer: q, hint: `Ask: what number times ${b} makes ${b * q}?` }
    },
  ],
  'fractions-basics': [
    () => {
      const d = pick([5, 6, 7, 8, 9, 10, 12])
      const a = int(1, d - 3)
      const b = int(1, d - a - 1)
      return { prompt: `${a}/${d} + ${b}/${d} = ? (write a fraction like 3/5)`, answer: frac(a + b, d), hint: 'The denominators match, so add the tops and keep the bottom.' }
    },
    () => {
      const k = pick([2, 3, 4, 5])
      const n = pick([1, 2, 3, 5])
      const d = pick([4, 6, 7, 9].filter((x) => x > n && gcd(n, x) === 1))
      return { prompt: `Simplify ${n * k}/${d * k}. (write a fraction like 3/4)`, answer: `${n}/${d}`, simplest: true, hint: `Divide the top and bottom by ${k}.` }
    },
  ],
  'measuring-time-and-money': [
    () => {
      const a = int(20, 90)
      const b = int(15, 80)
      const paid = Math.ceil((a + b + 5) / 50) * 50
      return { prompt: `You buy two things costing ${a} and ${b}, and pay with ${paid}. How much change do you get?`, answer: paid - a - b, hint: `Add the prices first (${a + b}), then subtract from ${paid}.` }
    },
    () => {
      const h = int(2, 9)
      const m = pick([15, 30, 45])
      return { prompt: `How many minutes are in ${h} hours and ${m} minutes?`, answer: h * 60 + m, hint: `${h} x 60, then add ${m}.` }
    },
  ],
  'decimals-and-percentages': [
    () => {
      const p = pick([5, 10, 15, 20, 25, 30, 40, 50, 75])
      const n = pick([40, 80, 120, 160, 200, 240, 400, 600])
      return { prompt: `What is ${p}% of ${n}?`, answer: (p * n) / 100, hint: `Turn ${p}% into ${p / 100}, then multiply by ${n}.` }
    },
    () => {
      const price = pick([200, 400, 500, 800, 1000, 1200, 2000])
      const off = pick([10, 20, 25, 50])
      return { prompt: `A ${money(price)} shirt is ${off}% off. What is the sale price?`, answer: price - (price * off) / 100, hint: `The discount is ${off}% of ${money(price)}. Subtract it from the price.` }
    },
  ],
  'ratios-and-proportions': [
    () => {
      const n = int(3, 12)
      const each = int(4, 25)
      return { prompt: `${n} notebooks cost ${n * each}. What does one notebook cost?`, answer: each, hint: `Divide ${n * each} by ${n}.` }
    },
    () => {
      const a = int(2, 5)
      const b = int(2, 6)
      const k = int(2, 6)
      return { prompt: `${a}/${b} = x/${b * k}. What is x?`, answer: a * k, hint: `The bottom was multiplied by ${k}, so multiply the top by ${k} too.` }
    },
  ],
  'negative-numbers': [
    () => {
      const a = int(1, 9)
      const b = int(a + 1, 15)
      return { prompt: `${a} + (-${b}) = ?`, answer: a - b, hint: `Start at ${a} on the number line and move ${b} to the left.` }
    },
    () => {
      const a = int(1, 12)
      const b = int(1, 12)
      return { prompt: `${a} - (-${b}) = ?`, answer: a + b, hint: 'Subtracting a negative is the same as adding.' }
    },
    () => {
      const a = int(2, 9)
      const b = int(2, 9)
      return { prompt: `(-${a}) x ${b} = ?`, answer: -a * b, hint: 'Different signs give a negative answer.' }
    },
  ],
  'intro-to-algebra': [
    () => {
      const a = int(2, 9)
      const b = int(1, 12)
      const x = int(2, 9)
      return { prompt: `If x = ${x}, what is ${a}x + ${b}?`, answer: a * x + b, hint: `Replace x with ${x}: ${a} x ${x}, then add ${b}.` }
    },
    () => {
      const x = int(3, 30)
      const a = int(4, 40)
      return { prompt: `Solve x + ${a} = ${x + a}.`, answer: x, hint: `Subtract ${a} from both sides.` }
    },
  ],
  'area-and-volume': [
    () => {
      const l = int(3, 15)
      const w = int(2, 12)
      return { prompt: `A rectangle is ${l} m long and ${w} m wide. What is its area in square metres?`, answer: l * w, hint: 'Area = length x width.' }
    },
    () => {
      const l = int(3, 15)
      const w = int(2, 12)
      return { prompt: `A rectangle is ${l} m long and ${w} m wide. What is its perimeter in metres?`, answer: 2 * (l + w), hint: 'Perimeter = 2 x (length + width).' }
    },
    () => {
      const b = 2 * int(2, 8)
      const h = int(3, 12)
      return { prompt: `A triangle has a base of ${b} and a height of ${h}. What is its area?`, answer: (b * h) / 2, hint: 'Area = half of base x height.' }
    },
    () => {
      const l = int(2, 9)
      const w = int(2, 9)
      const h = int(2, 9)
      return { prompt: `A box is ${l} cm long, ${w} cm wide and ${h} cm high. What is its volume in cubic centimetres?`, answer: l * w * h, hint: 'Volume = length x width x height.' }
    },
  ],
  'linear-equations': [
    () => {
      const x = int(-6, 12)
      const a = int(2, 9)
      const b = int(-12, 15)
      const sign = b < 0 ? '-' : '+'
      return { prompt: `Solve ${a}x ${sign} ${Math.abs(b)} = ${a * x + b}.`, answer: x, hint: `Undo the ${sign === '+' ? 'adding' : 'subtracting'} first, then divide both sides by ${a}.` }
    },
    () => {
      const m = int(-4, 6) || 2
      const b = int(-5, 8)
      const x1 = int(0, 3)
      const x2 = x1 + int(1, 4)
      return { prompt: `A line passes through (${x1}, ${m * x1 + b}) and (${x2}, ${m * x2 + b}). What is its slope?`, answer: m, hint: 'Slope = change in y divided by change in x.' }
    },
  ],
  'geometry-essentials': [
    () => {
      const a = int(30, 80)
      const b = int(30, 70)
      return { prompt: `A triangle has angles of ${a} and ${b} degrees. What is the third angle?`, answer: 180 - a - b, hint: 'The three angles add up to 180 degrees.' }
    },
    () => {
      const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15]])
      return { prompt: `A right triangle has shorter sides ${a} and ${b}. How long is the longest side?`, answer: c, hint: `${a} x ${a} + ${b} x ${b} = ${a * a + b * b}. What number times itself makes that?` }
    },
  ],
  'probability-basics': [
    () => {
      const r = int(1, 8)
      const b = int(2, 9)
      return { prompt: `A bag holds ${r} red and ${b} blue marbles. What is the chance of drawing red? (write a fraction like 3/10)`, answer: frac(r, r + b), hint: `Favourable over total: ${r} out of ${r + b}.` }
    },
    () => {
      const pct = pick([10, 20, 30, 35, 40, 60, 65])
      return { prompt: `The chance of rain is ${pct}%. What is the chance of no rain, as a percent?`, answer: 100 - pct, hint: 'The chances add up to 100%.' }
    },
  ],
  'data-and-graphs': [
    () => {
      const a = pick([50, 80, 100, 200, 250])
      const grow = pick([10, 20, 25, 50, 60, 75])
      return { prompt: `Sales rise from ${a} to ${a + (a * grow) / 100}. What is the percent increase?`, answer: grow, hint: `Divide the change (${(a * grow) / 100}) by the starting value (${a}), then multiply by 100.` }
    },
  ],
  'exponents-and-roots': [
    () => {
      const a = int(2, 5)
      const b = int(2, 4)
      return { prompt: `${a}^${b} = ?`, answer: a ** b, hint: `Multiply ${a} by itself ${b} times.` }
    },
    () => {
      const r = int(3, 15)
      return { prompt: `What is the square root of ${r * r}?`, answer: r, hint: `Which number times itself makes ${r * r}?` }
    },
  ],
  'descriptive-statistics': [
    () => {
      const n = 5
      const mean = int(10, 40)
      const xs = Array.from({ length: n - 1 }, () => int(mean - 8, mean + 8))
      xs.push(mean * n - xs.reduce((s, v) => s + v, 0))
      return { prompt: `What is the mean of ${xs.join(', ')}?`, answer: mean, hint: `Add them all (${mean * n}) and divide by ${n}.` }
    },
    () => {
      const xs = Array.from({ length: 5 }, () => int(1, 60))
      const sorted = [...xs].sort((a, b) => a - b)
      return { prompt: `What is the median of ${xs.join(', ')}?`, answer: sorted[2], hint: `Sort them (${sorted.join(', ')}) and take the middle one.` }
    },
  ],
  'interest-and-loan-math': [
    () => {
      const p = pick([1000, 2000, 5000, 10000])
      const r = pick([2, 4, 5, 6, 8])
      const t = int(2, 5)
      return { prompt: `What is the simple interest on ${money(p)} at ${r}% a year for ${t} years?`, answer: (p * r * t) / 100, hint: `Principal x rate x time: ${p} x ${r / 100} x ${t}.` }
    },
    () => {
      const r = pick([2, 3, 4, 6, 8, 9, 12])
      return { prompt: `Using the Rule of 72, about how many years does money take to double at ${r}% a year?`, answer: 72 / r, hint: `Divide 72 by ${r}.` }
    },
  ],
}

export const hasProblems = (topicId: string) => !!GENERATORS[topicId.split(':').pop() ?? '']

export function makeProblems(topicId: string, count = 5): Problem[] {
  const gens = GENERATORS[topicId.split(':').pop() ?? ''] ?? []
  if (!gens.length) return []
  const seen = new Set<string>()
  const out: Problem[] = []
  for (let guard = 0; out.length < count && guard < 80; guard++) {
    const p = gens[guard % gens.length]()
    if (!seen.has(p.prompt)) {
      seen.add(p.prompt)
      out.push(p)
    }
  }
  return out
}

/** Turns what the learner typed into a number: "1,200", "3/4", "0.75", "75%", "x = 4" all work. */
function toNumber(raw: string): number | null {
  const t = raw.toLowerCase().replace(/^[a-z]\s*=\s*/, '').replace(/[,%\s]/g, '').replace(/^\+/, '')
  const f = /^(-?\d+)\/(\d+)$/.exec(t)
  if (f) return Number(f[2]) ? Number(f[1]) / Number(f[2]) : null
  return /^-?\d*\.?\d+$/.test(t) ? Number(t) : null
}

export function isCorrect(p: Problem, typed: string): boolean {
  const got = toNumber(typed)
  const want = typeof p.answer === 'number' ? p.answer : toNumber(p.answer)
  if (got === null || want === null) return false
  if (Math.abs(got - want) > 0.005) return false
  if (p.simplest && typeof p.answer === 'string') return typed.replace(/\s/g, '') === p.answer
  return true
}

export const showAnswer = (p: Problem) => String(p.answer)

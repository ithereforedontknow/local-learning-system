// q(question, options, answerIndex, explanation)
export const q = (question, options, answer, explanation) => ({ question, options, answer, explanation })
// T(lesson, keyPoints, quiz, cards) where cards is [front, back][]
export const T = (lesson, keyPoints, quiz, cards) => ({
  lesson: lesson.trim(),
  keyPoints,
  quiz,
  cards: cards.map(([front, back]) => ({ front, back })),
})

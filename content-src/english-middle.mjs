import { q, T } from './helpers.mjs'

export default {
  'main-idea-and-details': T(
    `
Every good piece of writing is about something, and says something about it. Finding the main idea lets you understand and remember what you read.

## Key ideas

- The **topic** is what the text is about, in a word or short phrase, such as "honeybees".
- The **main idea** is the most important point the writer makes about the topic, such as "honeybees are important for our food supply".
- **Supporting details** are facts, examples and reasons that prove or explain the main idea.
- To find the main idea, check the title, the first and last sentences of each paragraph, and ideas that are repeated.
- A **summary** states the main idea and a few key details briefly, in your own words.

## Example

"Honeybees do more than make honey. They pollinate crops that supply a third of our food. Without them, many fruits and vegetables would be scarce."

The topic is honeybees. The main idea is that honeybees are important to our food supply. The detail that they pollinate crops supplying a third of our food supports it.

## Watch out for

The main idea is not always the first sentence. Sometimes it comes at the end, or it is only suggested. Also, do not confuse an interesting detail with the main idea. A detail explains the main idea; it does not cover the whole text.

## Remember

Ask, "What is this mostly about, and what is the writer's point about it?" Then check that the details support your answer.
`,
    [
      'The topic is the subject; the main idea is the point about the subject.',
      'Supporting details give proof, examples and reasons.',
      'Check titles, first and last sentences, and repeated ideas.',
      'A summary gives the main idea and key details in your own words.',
    ],
    [
      q('What is the difference between a topic and a main idea?', ['They are the same thing', 'The topic is the subject in a few words; the main idea is the point made about it', 'The main idea is always the first sentence', 'The topic is longer than the main idea'], 1, 'A topic names the subject. The main idea says what the writer wants you to understand about it.'),
      q('"Honeybees do more than make honey. They pollinate crops that supply a third of our food. Without them, many fruits and vegetables would be scarce." What is the main idea?', ['Honeybees make honey', 'Honeybees are important for our food supply because they pollinate crops', 'Fruit is expensive', 'Bees can sting'], 1, 'Every sentence supports the idea that honeybees matter for our food.'),
      q('Which sentence is a supporting detail for that main idea?', ['Honeybees are important to people.', 'Honeybees pollinate crops that supply a third of our food.', 'Bees are amazing.', 'Read more about honeybees.'], 1, 'It is a specific fact that backs up the main idea. The others only repeat it or give an opinion.'),
      q('Where is the main idea found?', ['Always in the first sentence', 'Always in the last sentence', 'Anywhere; check the title, the opening and closing sentences, and repeated ideas', 'Only in the title'], 2, 'Writers place the main idea in different spots, so use several clues.'),
      q('A good summary should...', ['Copy every detail', 'State the main idea and key details briefly in your own words', 'Add your own opinion', 'Be longer than the original'], 1, 'A summary is short and uses your own words.'),
    ],
    [
      ['Topic', 'What a text is about, in a word or short phrase'],
      ['Main idea', 'The most important point a writer makes about the topic'],
      ['Supporting detail', 'A fact, example or reason that backs up the main idea'],
      ['Summary', 'A short retelling of the main idea and key details in your own words'],
    ],
  ),

  'parts-of-speech-in-depth': T(
    `
English has eight parts of speech. Knowing them helps you write clearly and talk about how sentences work.

## Key ideas

- **Noun**: names a person, place, thing or idea (teacher, city, courage).
- **Pronoun**: replaces a noun (she, they, it, ours).
- **Verb**: shows action or being (write, is, seemed).
- **Adjective**: describes a noun (heavy, three, blue).
- **Adverb**: describes a verb, an adjective or another adverb. It often tells how, when, where or how much (quickly, very, tomorrow). Many end in -ly, but not all.
- **Preposition**: shows a relationship, often of place or time, between a noun and another word (in, on, under, during, after).
- **Conjunction**: joins words or clauses (and, but, or, because).
- **Interjection**: a word of strong feeling, often with an exclamation mark (Wow! Ouch!).

## Example

"Wow! She quickly ran under the bridge, but he walked slowly."

Wow is an interjection. She is a pronoun. Quickly and slowly are adverbs. Ran and walked are verbs. Under is a preposition. Bridge is a noun. But is a conjunction.

## Watch out for

A word's part of speech depends on its job in the sentence. "Light" is a noun in "the light is on", an adjective in "a light bag", and a verb in "light the candle".

## Remember

Do not memorize words by label. Ask what the word is doing in this sentence.
`,
    [
      'Eight parts: noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection.',
      'Adverbs describe verbs, adjectives or other adverbs.',
      'Prepositions show relationships; conjunctions join.',
      'The same word can be different parts of speech in different sentences.',
    ],
    [
      q('Which word is an adverb?', ['happy', 'quickly', 'table', 'under'], 1, 'Quickly tells how something is done.'),
      q('What does a preposition show?', ['An action', 'A relationship, such as place or time, between words', 'A strong feeling', 'A person'], 1, 'Words like in, on, under and during link a noun to the rest of the sentence.'),
      q('In "Tom wanted pizza, but it was gone", what is "but"?', ['A preposition', 'A conjunction', 'A pronoun', 'An interjection'], 1, 'But joins two clauses, so it is a conjunction.'),
      q('Which sentence uses "light" as a verb?', ['The light is bright.', 'Please light the candle.', 'This bag is light.', 'A light rain fell.'], 1, 'In "light the candle", light is an action.'),
      q('Which word is a pronoun in "Maria said that she was tired"?', ['Maria', 'said', 'she', 'tired'], 2, 'She replaces the noun Maria.'),
    ],
    [
      ['Adverb', 'A word that describes a verb, an adjective or another adverb (quickly, very)'],
      ['Preposition', 'A word that shows a relationship of place or time (in, under, after)'],
      ['Conjunction', 'A word that joins words or clauses (and, but, because)'],
      ['Pronoun', 'A word that takes the place of a noun (she, they, it)'],
    ],
  ),

  'writing-paragraphs': T(
    `
A paragraph is a small package of writing built around one idea. Clear paragraphs make long writing easy to follow.

## Key ideas

- A strong paragraph has three parts: a **topic sentence**, **supporting sentences** and a **concluding sentence**.
- The **topic sentence** states the main idea of the paragraph. It usually comes first.
- **Supporting sentences** give evidence: facts, examples, reasons and explanations. Each one should connect back to the topic sentence.
- The **concluding sentence** wraps up the idea or links to the next paragraph.
- **Transitions** such as first, for example, however and finally guide the reader from one thought to the next.
- Start a **new paragraph** whenever you move to a new main idea.

## Example

"Regular exercise helps both body and mind. For example, a daily walk strengthens the heart and muscles. It also reduces stress and improves sleep. In short, even a small amount of movement each day pays off."

The first sentence is the topic sentence. The two middle sentences give support. The last sentence concludes.

## Watch out for

A paragraph that wanders to several ideas loses the reader. If a sentence does not support the topic sentence, cut it or move it to its own paragraph.

## Remember

One paragraph, one main idea: say it, prove it, wrap it up.
`,
    [
      'Topic sentence, supporting sentences, concluding sentence.',
      'Every supporting sentence must connect to the topic sentence.',
      'Transitions guide the reader between ideas.',
      'New main idea means new paragraph.',
    ],
    [
      q('A topic sentence...', ['Ends the paragraph', 'States the main idea of the paragraph', 'Lists every detail', 'Must be a question'], 1, 'The topic sentence tells the reader what the paragraph is about.'),
      q('Which phrase introduces an example?', ['However', 'For example', 'Finally', 'Therefore'], 1, 'For example signals that a specific illustration follows.'),
      q('A well-built paragraph has...', ['Many unrelated ideas', 'One main idea', 'No ending', 'Only questions'], 1, 'Unity, meaning one central idea, is the mark of a good paragraph.'),
      q('When should you start a new paragraph?', ['Every three sentences', 'When you move to a new main idea', 'When you run out of space', 'Never'], 1, 'A new idea deserves a new paragraph.'),
      q('Which is the best concluding sentence for a paragraph about the benefits of exercise?', ['In short, regular exercise helps both body and mind.', 'I like pizza.', 'First, you should stretch.', 'Exercise is a verb.'], 0, 'It wraps up the paragraph\'s idea. The others are off-topic or belong at the beginning.'),
    ],
    [
      ['Topic sentence', 'The sentence that states the main idea of a paragraph'],
      ['Supporting sentences', 'Sentences with evidence, examples and reasons for the main idea'],
      ['Transition', 'A word or phrase that links ideas, like however or for example'],
      ['Paragraph unity', 'Every sentence in the paragraph supports one main idea'],
    ],
  ),

  'figurative-language': T(
    `
Figurative language says something in a way that is not meant to be taken word for word. Writers use it to create pictures, feelings and emphasis.

## Key ideas

- **Literal** language means exactly what it says. **Figurative** language means something more than the words alone.
- A **simile** compares two things using like or as: "Her smile was as bright as the sun."
- A **metaphor** says one thing is another: "Time is a thief."
- **Personification** gives human actions to something that is not human: "The wind whispered through the trees."
- **Hyperbole** is deliberate exaggeration: "I've told you a million times."
- An **idiom** is a phrase whose meaning is different from its words: "It's raining cats and dogs" means it is raining hard.
- **Alliteration** repeats the beginning sound of nearby words: "Peter picked a peck of pickled peppers."

## Example

"The classroom was a zoo." This is a metaphor. The room was not really a zoo, but the comparison tells you it was loud and chaotic. A simile would say, "The classroom was like a zoo."

## Watch out for

Idioms confuse new learners of English because the words do not add up to the meaning. When a phrase makes no literal sense, think "idiom".

## Remember

Ask, "Is this meant literally?" If not, name the technique and explain the effect it creates.
`,
    [
      'Simile uses like or as; metaphor says one thing is another.',
      'Personification gives human traits to non-human things.',
      'Hyperbole is exaggeration; an idiom has a non-literal meaning.',
      'Name the technique and explain its effect.',
    ],
    [
      q('"Her smile was as bright as the sun." What is this?', ['Metaphor', 'Simile', 'Hyperbole', 'Idiom'], 1, 'It compares using the word as, so it is a simile.'),
      q('"The wind whispered through the trees." What is this?', ['Personification', 'Simile', 'Idiom', 'Hyperbole'], 0, 'Wind cannot whisper; whispering is a human action.'),
      q('"I\'ve told you a million times!" What is this?', ['Simile', 'Personification', 'Hyperbole', 'Alliteration'], 2, 'It is a deliberate exaggeration.'),
      q('"Time is a thief." What is this?', ['Simile', 'Metaphor', 'Idiom', 'Alliteration'], 1, 'It says time is a thief without using like or as.'),
      q('"It\'s raining cats and dogs" is an example of...', ['an idiom', 'a simile', 'alliteration', 'a literal statement'], 0, 'The phrase\'s meaning, heavy rain, is different from its words.'),
    ],
    [
      ['Simile', 'A comparison using like or as'],
      ['Metaphor', 'A comparison that says one thing is another'],
      ['Personification', 'Giving human actions or feelings to something non-human'],
      ['Idiom', 'A phrase whose meaning is different from the meaning of its words'],
    ],
  ),

  'research-and-summarizing': T(
    `
Research is finding answers you can trust. Summarizing is how you turn what you found into your own, shorter, honest account of it.

## Key ideas

- Start with a clear **question**. It keeps you from drifting.
- Judge **sources**. Who wrote it, and are they an expert? When was it written? What is its purpose: to inform, to sell, or to persuade? Does it show evidence?
- Prefer reliable sources, such as government sites, universities, respected news organizations and published books.
- Use **more than one source** to confirm facts and to spot mistakes and bias.
- Take notes in **your own words** and write down where each idea came from.
- **Paraphrasing** restates an idea in your own words; it still needs credit. A **quotation** uses the exact words in quotation marks, with credit.
- **Plagiarism** is using someone else's words or ideas as if they were your own.
- A **summary** gives the main idea and key points in a short form.

## Example

You read a long article on sleep and teenagers. A good summary might be: "The article explains that teenagers need about eight to ten hours of sleep and that early school start times can reduce it, which affects mood and learning. (Source: author, title, date.)"

## Watch out for

Changing a few words of a sentence is not paraphrasing. Close the source, say the idea from memory, then check that you got it right.

## Remember

Ask a question, check your sources, write in your own words, and always give credit.
`,
    [
      'Judge sources by author, date, purpose and evidence.',
      'Use more than one source to confirm facts.',
      'Paraphrase and quote with credit; do not plagiarize.',
      'A summary is the main idea plus key points, in your own words.',
    ],
    [
      q('Which source is usually most reliable for health facts?', ['An anonymous social media post', 'A hospital or government health website', 'A product advertisement', 'A friend\'s rumor'], 1, 'Official health organizations review their information and are accountable for it.'),
      q('What does paraphrasing mean?', ['Copying exactly', 'Restating an idea in your own words and still giving credit', 'Leaving out the source', 'Making the text longer'], 1, 'The wording is yours, but the idea still belongs to the source.'),
      q('What is plagiarism?', ['Using someone else\'s words or ideas as if they were your own', 'Quoting with credit', 'Taking notes', 'Summarizing with a citation'], 0, 'Credit is what separates research from plagiarism.'),
      q('A good summary is...', ['Longer than the source', 'A short account of the main idea and key points', 'A list of your opinions', 'A word-for-word copy'], 1, 'It condenses the text without copying it.'),
      q('Why should you check more than one source?', ['To confirm facts and spot mistakes or bias', 'To make a paper longer', 'Because one source is never allowed', 'To avoid taking notes'], 0, 'Agreement between reliable sources builds confidence.'),
    ],
    [
      ['Reliable source', 'One with a named expert author, a recent date, a clear purpose and evidence'],
      ['Paraphrase', 'Restating an idea in your own words, with credit'],
      ['Plagiarism', 'Using someone else\'s words or ideas as your own'],
      ['Summary', 'A short account of the main idea and key points'],
    ],
  ),
}

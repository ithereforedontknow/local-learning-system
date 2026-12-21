import { q, T } from './helpers.mjs'

export default {
  'phonics-and-sounds': T(
    `
Every word is built from small sounds. Phonics is the skill of matching letters to those sounds, so you can read new words and spell them too.

## Key ideas

- English has 26 letters but about 44 sounds, so some letters and letter groups share jobs.
- **Vowels** are a, e, i, o, u (and sometimes y). A short vowel sounds like the one in cat, bed, sit, hot and cup. A long vowel says its own name, like in cake, bee, bike, boat and mule.
- **Consonants** are all the other letters. Some work together as a **blend**, where you hear both sounds, like bl in black or st in star.
- A **digraph** is two letters that make just one sound: sh in ship, ch in chip, th in thin.
- **Blending** means saying each sound and then sliding them together: c - a - t, cat.

## Example

Let's read "ship". Look for the digraph first: sh is one sound. Then add the others: sh - i - p. Slide them together and you get ship. That is three sounds, even though there are four letters.

## Watch out for

Some words do not follow the sound rules, like said, was and the. These are called **sight words**. The best way to learn them is to see them again and again until you know them by heart.

## Remember

Letters stand for sounds, and you can read a new word by sounding it out and blending the sounds together. Keep an eye out for vowels, blends and digraphs.
`,
    [
      'Vowels are a, e, i, o, u (and sometimes y).',
      'A digraph is two letters making one sound, like sh or ch.',
      'Blending means saying each sound, then sliding them together.',
      'Sight words break the usual rules, so learn them by sight.',
    ],
    [
      q('Which group has only vowels?', ['a, e, i, o, u', 'b, c, d, f', 'm, n, p, q', 's, t, v, w'], 0, 'The vowels are a, e, i, o and u. The other letters are consonants.'),
      q('How many sounds are in the word "ship"?', ['2', '3', '4', '5'], 1, 'Ship is sh - i - p. The two letters sh make one sound, so there are three sounds.'),
      q('Which pair of letters makes only one sound?', ['sh in ship', 'st in star', 'bl in black', 'tr in train'], 0, 'sh is a digraph: two letters, one sound. In st, bl and tr you can hear both letters.'),
      q('Which word has a long vowel sound?', ['cat', 'cake', 'cup', 'hot'], 1, 'In cake, the a says its own name. The other words have short vowel sounds.'),
      q('What is blending?', ['Mixing paint colors', 'Saying each sound and sliding them together to read a word', 'Writing letters in a row', 'Counting the letters in a word'], 1, 'Blending turns separate sounds into a word, like c - a - t becoming cat.'),
    ],
    [
      ['Vowels', 'a, e, i, o, u (and sometimes y)'],
      ['Digraph', 'Two letters that make one sound, like sh, ch or th'],
      ['Blending', 'Saying each sound, then sliding them together to read a word'],
      ['Sight words', 'Common words that break the usual sound rules, like said and was'],
    ],
  ),

  'reading-short-stories': T(
    `
A story is more fun, and easier to understand, when you know the parts it is made from. Good readers look for these parts as they read.

## Key ideas

- **Characters** are the people or animals in the story. Ask: who is this story about?
- The **setting** is where and when the story happens, like "a dark forest at night" or "a classroom on Monday".
- Most stories have a **problem** that the characters must fix or face. This is what makes the story exciting.
- The **solution** is how the problem is solved. It usually comes near the end.
- A story has a **beginning**, a **middle** and an **end**.
- When you **retell** a story, you say who it was about, what happened, and how it ended, in your own words.

## Example

At the park, Mia's red kite got stuck in a tree. She asked her dad for help. He lifted her up, and she got the kite back.

The characters are Mia and her dad. The setting is the park. The problem is the kite stuck in the tree. The solution is that Dad lifted Mia up to reach it.

## Watch out for

When you meet a word you do not know, do not skip it. Look at the pictures, read the rest of the sentence, and think about what would make sense.

## Remember

Look for the characters, the setting, the problem and the solution. If you can retell the story in your own words, you understood it.
`,
    [
      'Characters are who the story is about; the setting is where and when.',
      'The problem is what the characters must fix; the solution is how they fix it.',
      'Stories have a beginning, a middle and an end.',
      'To retell, say who, what happened and how it ended in your own words.',
    ],
    [
      q('In a story, who are the characters?', ['The people or animals in the story', 'The place where it happens', 'The problem that is solved', 'The last sentence'], 0, 'Characters are the people or animals the story is about.'),
      q('"Late at night, in a dark forest, a fox looked for food." What is the setting?', ['A fox', 'Late at night in a dark forest', 'Looking for food', 'A hungry animal'], 1, 'The setting tells where and when: a dark forest, late at night.'),
      q('What is the "problem" in a story?', ['The title', 'Something the characters must fix or face', 'The name of the author', 'A happy ending'], 1, 'The problem is the trouble or challenge that drives the story.'),
      q('Mia\'s kite got stuck in a tree. Her dad lifted her up and she got it back. What is the solution?', ['The kite was stuck', 'Dad lifted her to reach the kite', 'Mia was at the park', 'The kite was red'], 1, 'The solution is how the problem was solved: Dad lifted her up.'),
      q('Which is a good way to understand a story better?', ['Skip the hard parts', 'Retell it in your own words', 'Only look at the pictures', 'Read as fast as you can'], 1, 'Retelling shows what you understood, and it helps you remember.'),
    ],
    [
      ['Characters', 'The people or animals a story is about'],
      ['Setting', 'Where and when a story happens'],
      ['Problem and solution', 'The trouble the characters face, and how they fix it'],
      ['Retelling', 'Saying who, what happened and how it ended, in your own words'],
    ],
  ),

  'nouns-verbs-and-adjectives': T(
    `
Words do different jobs in a sentence. Three of the most important jobs belong to nouns, verbs and adjectives.

## Key ideas

- A **noun** names a person, place, thing or idea: girl, school, ball, happiness.
- A **proper noun** is the special name of one person or place. It starts with a capital letter: Maria, Manila.
- A **verb** shows an action or a state of being: run, eat, jump, is.
- An **adjective** describes a noun. It tells what kind, which one or how many: big, red, tasty, three.

## Example

"The tiny puppy chased the red ball."

- Nouns: puppy, ball
- Verb: chased
- Adjectives: tiny, red

Take away the adjectives and the sentence still works: "The puppy chased the ball." Adjectives add detail.

## Watch out for

Some words can do more than one job. In "I play", play is a verb. In "the play", it is a noun. Ask yourself what the word is doing in the sentence.

## Remember

Nouns name, verbs do or be, and adjectives describe. Find the verb first, then ask who or what is doing it.
`,
    [
      'A noun names a person, place, thing or idea.',
      'A verb shows an action or a state of being.',
      'An adjective describes a noun.',
      'A proper noun is a special name and starts with a capital letter.',
    ],
    [
      q('Which word is a noun?', ['jump', 'bright', 'teacher', 'quickly'], 2, 'Teacher names a person. Jump is a verb, bright is an adjective, and quickly is an adverb.'),
      q('Which word is the verb in "The dog barked loudly"?', ['dog', 'barked', 'loudly', 'The'], 1, 'Barked is the action the dog did.'),
      q('What does an adjective do?', ['Names a place', 'Describes a noun', 'Shows action', 'Joins two sentences'], 1, 'Adjectives tell more about nouns, such as what kind or how many.'),
      q('Which word is an adjective in "The tall boy kicked the ball"?', ['boy', 'tall', 'kicked', 'ball'], 1, 'Tall describes the noun boy.'),
      q('Which sentence has a noun, a verb and an adjective?', ['Birds sing.', 'Happy birds sing.', 'Sing happily.', 'Happy and kind.'], 1, 'In "Happy birds sing", happy is the adjective, birds is the noun and sing is the verb.'),
    ],
    [
      ['Noun', 'A word that names a person, place, thing or idea'],
      ['Verb', 'A word that shows an action or a state of being'],
      ['Adjective', 'A word that describes a noun'],
      ['Proper noun', 'The special name of a person or place; it starts with a capital letter'],
    ],
  ),

  'writing-complete-sentences': T(
    `
A sentence tells a complete idea. If something is missing, the reader is left wondering, "Who? Did what?"

## Key ideas

- Every sentence needs a **subject**: who or what the sentence is about.
- Every sentence needs a **predicate**, which has a verb and tells what the subject does or is.
- A sentence starts with a **capital letter**.
- A sentence ends with an end mark: a period (.) for a statement, a question mark (?) for a question, or an exclamation mark (!) for strong feeling.
- A group of words missing a subject or a verb is a **fragment**, not a sentence.

## Example

- "Sam ate lunch." is complete. Sam is the subject; ate lunch is the predicate.
- "Ate lunch." is a fragment. It does not say who ate.
- "The big dog." is a fragment too. It does not say what the dog did.

To fix a fragment, add the missing part: "The big dog barked."

## Watch out for

A group of words can sound like a sentence and still be a fragment, like "Because it was raining." It leaves you waiting for more. Read it out loud and ask, "Is the idea finished?"

## Remember

Capital letter, subject, verb, end mark. If all four are there and the idea is complete, you have a sentence.
`,
    [
      'A sentence needs a subject and a verb and tells a complete idea.',
      'It starts with a capital letter and ends with . ? or !',
      'A fragment is missing a subject or a verb.',
      'Read it aloud: is the idea finished?',
    ],
    [
      q('Which is a complete sentence?', ['Under the bed', 'The cat sleeps.', 'Running fast', 'Because it rained'], 1, 'The cat sleeps. has a subject (the cat), a verb (sleeps), a capital letter and an end mark.'),
      q('A sentence starts with...', ['a capital letter', 'a comma', 'a number', 'a period'], 0, 'Every sentence begins with a capital letter.'),
      q('Which mark ends a question?', ['.', '!', '?', ','], 2, 'A question mark ends a question.'),
      q('What is missing from "Jumped over the fence."?', ['A verb', 'A subject (who jumped)', 'A capital letter', 'An end mark'], 1, 'We do not know who jumped, so the subject is missing.'),
      q('"The red bus" is not a sentence because it is missing...', ['a subject', 'an action (a verb)', 'a capital letter', 'spaces'], 1, 'It names something but says nothing about what the bus does or is.'),
    ],
    [
      ['Subject', 'Who or what the sentence is about'],
      ['Predicate', 'The part with the verb; it tells what the subject does or is'],
      ['Fragment', 'A group of words missing a subject or a verb'],
      ['End marks', 'Period for a statement, question mark for a question, exclamation mark for strong feeling'],
    ],
  ),

  'spelling-patterns': T(
    `
English spelling looks messy, but many words follow patterns. When you learn the patterns, you can spell hundreds of words.

## Key ideas

- **Silent e:** an e at the end of a word is often silent and makes the vowel before it long. Compare cap and cape, kit and kite.
- **Plurals:** most words just add s (cats). If the word ends in s, x, z, ch or sh, add es (boxes, dishes). If a word ends in a consonant plus y, change the y to i and add es (baby becomes babies).
- **"i before e, except after c":** believe, but receive. There are exceptions, such as weird and science.
- **Doubling:** in a short word with one vowel and one ending consonant, double the last letter before adding -ing or -ed: hop becomes hopping, run becomes running.

## Example

Add -ing to "sit". It has one vowel and ends in one consonant, so double the t: sitting. Now add -ing to "sleep". It has two vowels together, so do not double: sleeping.

## Watch out for

Patterns have exceptions, so keep a list of words that trip you up. Then check it often.

## Remember

Look for the pattern before you spell. Silent e makes vowels long, plurals add s or es, and short words double their last letter before -ing.
`,
    [
      'Silent e makes the vowel before it long (cap, cape).',
      'Plurals add s or es; consonant + y changes to ies.',
      'i before e, except after c, with a few exceptions.',
      'Short one-vowel words double the last letter before -ing.',
    ],
    [
      q('What is the plural of "box"?', ['boxs', 'boxes', 'boxies', 'boxen'], 1, 'Words ending in x add es.'),
      q('Which word has a long a sound because of silent e?', ['cap', 'cape', 'cat', 'cab'], 1, 'The silent e in cape makes the a say its own name.'),
      q('Which is spelled correctly?', ['recieve', 'receive', 'receeve', 'riceive'], 1, 'After the letter c, the rule is e before i: receive.'),
      q('What happens when you add -ing to "hop"?', ['hoping', 'hopping', 'hopeing', 'hoppping'], 1, 'Hop is a short one-vowel word, so double the p: hopping. Hoping comes from hope.'),
      q('What is the plural of "baby"?', ['babys', 'babyes', 'babies', 'babyies'], 2, 'A consonant plus y changes to ies.'),
    ],
    [
      ['Silent e', 'An e at the end of a word that makes the vowel before it long'],
      ['Plural of box, dish', 'Add es to words ending in s, x, z, ch or sh'],
      ['Plural of baby', 'Change consonant + y to ies: babies'],
      ['Doubling rule', 'Double the last letter of a short one-vowel word before -ing: running'],
    ],
  ),
}

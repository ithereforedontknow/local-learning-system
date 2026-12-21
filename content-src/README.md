# Lesson and question sources

These files are where every lesson, key point, flashcard and quiz question comes from. The app reads the JSON in `src/content/`; these files generate it.

Edit a lesson or question here, then rebuild:

    npm i -D tsx
    npx tsx content-src/build.mjs math      # or: english

The build checks every topic (lesson length, 3-5 answer options, answer index in range, no duplicate options) and fails loudly if something is wrong.

- `<subject>-<stage>.mjs`: lesson, key points, first quiz questions and flashcards per topic.
- `extra-<subject>.mjs`: extra quiz questions. The app asks 5 random ones from the bank of 10 each time.
- `helpers.mjs`: `q(question, options, answerIndex, explanation)` and `T(lesson, keyPoints, quiz, cards)`.

Everything here was AI-written and has not been reviewed by a teacher. Corrections are welcome.

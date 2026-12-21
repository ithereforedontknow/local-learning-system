import { q, T } from './helpers.mjs'

export default {
  'academic-writing': T(
    `
Academic writing is writing for readers who expect clear claims, careful evidence and an honest account of what is and is not known. These habits also help anywhere you need to be taken seriously.

## Key ideas

- **Audience and purpose** come first. Ask who will read this and what they should know, believe or do afterward.
- Use a **formal register**: precise words, no slang, and no filler like "kind of" or "basically".
- Make a **claim** and support it with **evidence** and **reasoning** rather than assertion. A paragraph typically moves from claim, to evidence, to explanation of why the evidence supports the claim.
- **Hedge** when the evidence is not conclusive. Words like may, suggests and appears to are honest, not weak: "These results suggest that..."
- **Synthesize** sources: instead of summarizing one after another, combine them to build your own point and show where they agree or conflict.
- Writing is a process: **draft**, then **revise** (ideas, structure, clarity), then **edit** (sentences and word choice), then **proofread** (typos and formatting).

## Example

Weak: "Studies show social media is bad for everyone."

Stronger: "Several studies link heavy social media use with lower reported wellbeing among teenagers, though the evidence does not yet show that one causes the other."

The second version is specific, hedged and accurate.

## Watch out for

Revising is not proofreading. If you fix commas before you check whether the argument makes sense, you may polish sentences you later cut. Work from big to small.

## Remember

Know your reader, make a claim, prove it with evidence, hedge honestly, and revise before you proofread.
`,
    [
      'Formal register: precise, no slang or filler.',
      'Claim, evidence, reasoning.',
      'Hedging signals honest uncertainty.',
      'Draft, revise, edit, proofread, in that order.',
    ],
    [
      q('Which sentence suits academic writing best?', ['Stuff like this kind of shows that...', 'These results suggest that...', 'OMG the data is crazy', 'Basically it\'s obvious'], 1, 'It is precise, formal and appropriately cautious.'),
      q('What does hedging mean in academic writing?', ['Avoiding the question', 'Using cautious language such as may or suggests when evidence is not conclusive', 'Hiding sources', 'Lengthening sentences'], 1, 'Hedging matches the strength of a claim to the strength of the evidence.'),
      q('How is revising different from proofreading?', ['Revising fixes typos only', 'Revising improves ideas, structure and clarity; proofreading fixes surface errors', 'Revising happens last', 'There is no difference'], 1, 'Revise the big things first; proofread at the end.'),
      q('What does synthesis mean?', ['Summarizing one source at a time', 'Combining several sources to build your own point', 'Quoting a source', 'Listing sources alphabetically'], 1, 'Synthesis puts sources in conversation with each other and with your argument.'),
      q('Which order is best for the writing process?', ['Proofread, draft, revise', 'Draft, revise, edit, proofread', 'Edit, proofread, draft', 'Revise, proofread, draft'], 1, 'Work from large-scale issues down to small details.'),
    ],
    [
      ['Hedging', 'Cautious wording (may, suggests) that matches the strength of the evidence'],
      ['Synthesis', 'Combining several sources to build your own point'],
      ['Revising', 'Improving ideas, structure and clarity before polishing sentences'],
      ['Academic register', 'Formal, precise language without slang or filler'],
    ],
  ),

  'critical-reading': T(
    `
Critical reading means reading actively and asking questions as you go: not just "what does this say?" but "how does it know, and why is it saying it?"

## Key ideas

- **Preview** first: read the title, headings, introduction and conclusion so you know where the text is going.
- **Annotate** actively. Underline claims, circle key terms and write questions or reactions in the margin, in your own words rather than highlighting everything.
- **SQ3R** is a classic study method: Survey, Question, Read, Recite and Review.
- Find the author's **claim**, **evidence** and **purpose**: to inform, persuade, entertain or sell.
- Separate **facts** (can be verified), **opinions** (judgments) and **inferences** (conclusions drawn from evidence).
- Look for **assumptions**: unstated beliefs the argument depends on.
- Consider **bias**: who wrote this, who paid for it, what might they gain, and what perspectives are missing?

## Example

"This policy is clearly a disaster, as the report shows."

"Clearly a disaster" is an opinion. "The report shows" points to evidence, so check the report. Does the evidence support so strong a word? An assumption may be hiding here, such as that the policy's only goal was to cut costs.

## Watch out for

Being critical does not mean being cynical. The aim is to weigh evidence fairly, including evidence for views you dislike. Also, agreeing with a text does not make it well argued.

## Remember

Preview, annotate, question the evidence, and ask what is assumed and who benefits.
`,
    [
      'Preview, annotate, and read with questions.',
      'SQ3R: Survey, Question, Read, Recite, Review.',
      'Fact, opinion and inference are different.',
      'Check assumptions and possible bias.',
    ],
    [
      q('What does SQ3R stand for?', ['Survey, Question, Read, Recite, Review', 'Skim, Quote, Read, Rewrite, Repeat', 'Scan, Question, Rewrite, Revise, Read', 'Summarize, Quiz, Read, Reflect, Reread'], 0, 'SQ3R is a five-step reading and study method.'),
      q('What is an assumption in an argument?', ['A proven fact', 'An unstated belief the argument relies on', 'The conclusion', 'A direct quotation'], 1, 'Assumptions are taken for granted, so they often go unexamined.'),
      q('Which of these is an opinion?', ['The report was published in 2021.', 'The policy is clearly a disaster.', 'The study surveyed 500 people.', 'Rainfall rose 10 percent last year.'], 1, 'It is a judgment, not something that can be verified like the others.'),
      q('Which describes active reading?', ['Highlighting everything', 'Asking questions and annotating in your own words', 'Reading once, quickly', 'Avoiding notes'], 1, 'Active readers interact with the text.'),
      q('What helps you judge possible bias?', ['Asking who wrote it, who funded it, and what they might gain', 'Checking how long it is', 'Checking if it is a PDF', 'Counting the pictures'], 0, 'Interests and funding can shape what is presented.'),
    ],
    [
      ['SQ3R', 'Survey, Question, Read, Recite, Review'],
      ['Assumption', 'An unstated belief that an argument depends on'],
      ['Fact vs opinion', 'A fact can be verified; an opinion is a judgment'],
      ['Bias', 'A tilt toward a view or interest; ask who wrote it and who benefits'],
    ],
  ),

  'argument-and-logical-fallacies': T(
    `
An argument is a set of reasons offered to support a conclusion. Learning how arguments work, and how they fail, protects you from bad reasoning, including your own.

## Key ideas

- An argument has **premises** (the reasons) and a **conclusion** (what they are meant to prove).
- A **valid** argument is one where, if the premises were true, the conclusion would have to be true. A **sound** argument is valid and has true premises.
- **Deductive** arguments aim for certainty. **Inductive** arguments aim for probability, such as generalizing from examples.
- A **fallacy** is a pattern of faulty reasoning that can seem convincing. Common ones:
  - **Ad hominem**: attacking the person instead of their argument.
  - **Straw man**: attacking a distorted, weaker version of someone's position.
  - **False dilemma**: presenting two options as the only ones when others exist.
  - **Slippery slope**: claiming one step will inevitably lead to extreme consequences without evidence.
  - **Hasty generalization**: drawing a broad conclusion from too few examples.
  - **Post hoc**: assuming that because B followed A, A caused B.
  - **Circular reasoning**: using the conclusion as a premise.
  - **Appeal to popularity**: claiming something is true because many believe it.

## Example

"Either we ban all cars or we accept polluted air forever."

This is a false dilemma. There are other options, such as cleaner vehicles, public transport and cycling lanes.

## Watch out for

A fallacy does not prove the conclusion is false; it only means this argument fails to support it. Also, use these labels to understand arguments, not to dismiss people.

## Remember

Find the premises and conclusion, ask whether the premises are true and actually support the conclusion, and watch for tricks.
`,
    [
      'Premises support a conclusion; valid + true premises = sound.',
      'Fallacies are persuasive but faulty patterns.',
      'Ad hominem attacks the person; straw man distorts the position.',
      'A fallacy does not prove the conclusion false.',
    ],
    [
      q('"You can\'t trust her argument about taxes; she\'s rude." Which fallacy is this?', ['Straw man', 'Ad hominem', 'Slippery slope', 'False dilemma'], 1, 'It attacks the person instead of the argument.'),
      q('"Either we ban all cars or accept pollution forever." Which fallacy is this?', ['False dilemma', 'Circular reasoning', 'Ad hominem', 'Appeal to authority'], 0, 'It presents two options as if no others existed.'),
      q('What is a straw man?', ['Attacking a distorted version of the opponent\'s argument', 'Attacking the person making the argument', 'Appealing to popularity', 'Assuming the conclusion in the premises'], 0, 'The weaker, distorted version is easy to knock down but is not what the opponent said.'),
      q('"I wore my lucky socks and we won, so the socks caused the win." What is this?', ['Post hoc fallacy', 'Ad hominem', 'Straw man', 'False dilemma'], 0, 'Following something in time does not mean it was caused by it.'),
      q('A sound argument is one that is...', ['Valid and has true premises', 'Popular', 'Emotional', 'Short'], 0, 'Validity plus true premises guarantees a true conclusion.'),
    ],
    [
      ['Valid vs sound', 'Valid: the conclusion follows from the premises. Sound: valid and the premises are true'],
      ['Ad hominem', 'Attacking the person instead of the argument'],
      ['Straw man', 'Attacking a distorted, weaker version of someone\'s position'],
      ['Post hoc', 'Assuming that because B followed A, A caused B'],
    ],
  ),

  'writing-clearly-at-work': T(
    `
At work, people skim. They read between meetings and want to know what you need. Clear writing saves their time, avoids mistakes and makes you look competent.

## Key ideas

- Start with **audience and purpose**. What does the reader need to know or do, and by when?
- Use **bottom line up front** (BLUF): put the request, decision or main point first, then give the background.
- Write a **specific subject line**. "Budget approval needed by Friday" works better than "Question".
- Prefer **short sentences** and **plain words**: use instead of utilize, help instead of facilitate.
- Choose the **active voice**: "Ana finished the report" is shorter and clearer than "The report was finished by Ana", and it says who did it.
- Use **bullets** or short numbered lists for steps and options, and **bold** only sparingly.
- Cut **filler**: "I just wanted to reach out to touch base about" becomes "Can we meet Tuesday?"
- Keep the **tone** polite and direct, and end with the next step.

## Example

Before: "Hi, I hope you are well. I was wondering if perhaps there might be an opportunity to discuss the project at some point."

After: "Subject: Project kickoff, 15 minutes this week? Hi Ben, could we meet for 15 minutes on Wednesday or Thursday to kick off the project? Tell me what time suits you. Thanks, Ana"

## Watch out for

Do not bury your request in the fourth paragraph, and do not send one message with five unrelated questions. If you need a decision, say so and give a deadline.

## Remember

Lead with the point, keep it short, name the action and the date.
`,
    [
      'Bottom line up front: lead with the request or main point.',
      'Specific subject lines.',
      'Active voice and plain words.',
      'Cut filler, and state the next step and deadline.',
    ],
    [
      q('What does "bottom line up front" mean?', ['Put the main point or request first', 'Hide the conclusion until the end', 'End with thanks', 'Use big words'], 0, 'Busy readers should see what matters immediately.'),
      q('Which sentence is in the active voice?', ['The report was finished by Ana.', 'Ana finished the report.', 'The report has been completed.', 'It was decided that the report is done.'], 1, 'The subject, Ana, performs the action.'),
      q('A good email subject line...', ['Is vague so it feels polite', 'Says what the email is about or what you need', 'Is left blank', 'Is in all capitals'], 1, 'A specific subject helps readers prioritize and find the message later.'),
      q('Which is the plainer word?', ['use', 'utilise', 'utilization', 'employ the use of'], 0, 'Plain words are quicker to read and understand.'),
      q('You need a decision. What should you do?', ['Bury the request in paragraph four', 'State the request and the deadline clearly near the top', 'Hint politely and hope', 'Ask five unrelated questions at once'], 1, 'A clear ask with a date makes it easy to act.'),
    ],
    [
      ['BLUF', 'Bottom line up front: lead with the main point or request'],
      ['Active voice', 'The subject does the action: Ana finished the report'],
      ['Subject line', 'Should say what the message is about or what you need'],
      ['Filler', 'Words that add length but not meaning, like "just wanted to touch base"'],
    ],
  ),

  'public-speaking': T(
    `
Public speaking is a skill, not a gift. Most good speakers are people who prepared carefully and practiced out loud.

## Key ideas

- Start with the **audience**: who are they, what do they already know, and what do they need from you?
- A simple **structure** works: an opening that grabs attention and says why it matters, about **three main points**, and a close that sums up and says what to do next.
- Open with a story, a surprising fact or a question rather than an apology.
- Use **slides** to support what you say with a few words or one image per idea. They should not replace you or be read aloud.
- Practice **out loud**, standing up, and with a timer. Reading silently does not prepare your mouth.
- Slow down and **pause**. Pauses let listeners absorb ideas and give you time to think.
- Look at people, one at a time, for a full thought.
- **Nerves** are normal. Slow breathing, thorough preparation and thinking "I'm excited" can help channel the energy.
- In **Q&A**, listen to the whole question, pause, and answer briefly. It is fine to say "I don't know; I'll find out".

## Example

Instead of "Um, so, today I'll be talking about, uh, recycling," try: "Last year our office threw away enough paper to fill this room. Here are three changes that cut it in half."

## Watch out for

Memorizing a speech word for word can make you freeze if you lose your place. Memorize the structure and the key points, not every sentence.

## Remember

Know your audience, give three points, practice aloud, and slow down.
`,
    [
      'Open strongly, make about three points, close with a next step.',
      'Slides support the speaker; they do not replace them.',
      'Rehearse aloud and use pauses.',
      'Prepare, breathe and answer questions honestly.',
    ],
    [
      q('A good opening...', ['Apologizes for being nervous', 'Grabs attention and shows why the topic matters', 'Reads the slide', 'Lists an outline for five minutes'], 1, 'A strong opening earns attention in the first moments.'),
      q('As a rule of thumb, how many main points work well in a short talk?', ['As many as possible', 'About three', 'Exactly twelve', 'One word each'], 1, 'Around three points are easy for listeners to follow and remember.'),
      q('What is the best use of slides?', ['Full paragraphs to read aloud', 'A few visuals or key words that support your talk', 'A replacement for speaking', 'Everything you know about the topic'], 1, 'Slides should help the audience, not compete with you.'),
      q('Which helps with nerves?', ['Avoiding practice', 'Rehearsing aloud and using slow breathing', 'Speaking faster', 'Memorizing every word with no flexibility'], 1, 'Preparation and calm breathing reduce anxiety.'),
      q('Why use pauses?', ['They let listeners absorb ideas and give you time to think', 'They show you forgot', 'They fill the time', 'They annoy the audience'], 0, 'Well-placed pauses make you sound confident and clear.'),
    ],
    [
      ['Rule of three', 'A short talk works best with about three main points'],
      ['Opening hook', 'A story, fact or question that grabs attention and shows why it matters'],
      ['Pause', 'A deliberate silence that lets ideas sink in and gives you time to think'],
      ['Slides as support', 'Use a few words or one image per idea; do not read them aloud'],
    ],
  ),
}

import { q, T } from './helpers.mjs'

export default {
  'essay-structure': T(
    `
An essay is an argument made in an organized way. A clear structure lets the reader follow your thinking from the first line to the last.

## Key ideas

- The **introduction** has three jobs: a **hook** that grabs attention, **context** that orients the reader, and a **thesis** that states your central claim.
- A strong **thesis** is specific and arguable. "School is important" is a statement everyone accepts. "Schools should start later because teenagers learn better with more sleep" takes a position that needs support.
- Each **body paragraph** covers one point: a topic sentence, evidence (a fact, quotation or example), and **analysis**, which explains how the evidence supports your point.
- **Transitions** connect paragraphs so the essay reads as one line of thought.
- The **conclusion** restates the thesis in fresh words, pulls the points together and shows why the topic matters. It does not introduce new evidence.

## Example

Thesis: "Cities should invest in cycling lanes because they reduce traffic, improve health and cost less than new roads."

That thesis promises three body paragraphs: traffic, health and cost. Each paragraph then gives evidence and explains it.

## Watch out for

Evidence does not speak for itself. If a paragraph is only quotations and facts, add the analysis: "This shows that..." Also avoid announcing your essay ("In this essay I will...") and prefer simply making the argument.

## Remember

Hook, context, thesis; then one point per paragraph with evidence and analysis; then a conclusion that answers "so what?".
`,
    [
      'Introduction: hook, context, thesis.',
      'Thesis: specific and arguable, usually at the end of the introduction.',
      'Body paragraph: topic sentence, evidence, analysis.',
      'Conclusion: restate the thesis in new words and show why it matters.',
    ],
    [
      q('Which is the strongest thesis statement?', ['Social media is a topic many people discuss.', 'Schools should start later because teenagers learn better with more sleep.', 'I am going to write about school start times.', 'School is important.'], 1, 'It takes a clear position and gives a reason that the essay can defend.'),
      q('Where does a thesis usually go?', ['At the end of the conclusion only', 'At the end of the introduction', 'In the middle of a body paragraph', 'Before the title'], 1, 'Placing it at the end of the introduction tells the reader what the essay will argue.'),
      q('In a body paragraph, what does "analysis" mean?', ['Repeating the evidence', 'Explaining how the evidence supports your point', 'Adding a new topic', 'Summarizing the whole essay'], 1, 'Analysis connects evidence to your claim.'),
      q('What should a conclusion do?', ['Introduce new evidence', 'Restate the thesis in fresh words and show why it matters', 'Apologize for any gaps', 'Copy the introduction'], 1, 'The conclusion brings the argument together without adding new material.'),
      q('What is a "hook"?', ['The thesis', 'An opening line that grabs the reader\'s attention', 'A citation', 'The conclusion'], 1, 'A hook can be a question, a striking fact, or a short story.'),
    ],
    [
      ['Thesis', 'A specific, arguable claim that the whole essay defends'],
      ['Hook', 'An opening line designed to grab the reader\'s attention'],
      ['Analysis', 'Explaining how your evidence supports your point'],
      ['Conclusion', 'Restates the thesis in new words and shows why the argument matters'],
    ],
  ),

  'grammar-and-punctuation': T(
    `
Grammar and punctuation are the traffic signals of writing. They tell the reader where to pause, stop and turn, so your meaning arrives intact.

## Key ideas

- **Commas** separate items in a list, follow an introductory phrase ("After the storm passed, we went outside"), and sit before a conjunction that joins two complete sentences ("I was tired, so I went to bed").
- A **comma splice** wrongly joins two complete sentences with only a comma. Fix it with a period, a semicolon, or a comma plus a conjunction.
- A **semicolon** joins two closely related complete sentences: "I was tired; I went to bed."
- A **colon** introduces a list or explanation after a complete sentence.
- **Apostrophes** show possession (Maria's book) or contraction (it's means it is). Its, without an apostrophe, is the possessive: "The dog wagged its tail."
- **Subject-verb agreement:** a singular subject takes a singular verb, a plural subject takes a plural one. Ignore words between them: "The list of items is long."

## Example

Wrong: "The committee reviewed the budget, it approved the plan." (comma splice)

Right: "The committee reviewed the budget, and it approved the plan." or "The committee reviewed the budget; it approved the plan."

## Watch out for

Do not add a comma just because you pause when speaking. Pauses and grammar rules do not always match. When in doubt, find the complete sentences and decide how to join them.

## Remember

Identify the complete sentences first. Punctuation mostly decides how they connect.
`,
    [
      'Fix comma splices with a period, semicolon, or comma plus conjunction.',
      'It\'s = it is; its = belonging to it.',
      'A comma follows an introductory clause or phrase.',
      'The verb agrees with the subject, not the nearest noun.',
    ],
    [
      q('Which sentence is correct?', ['Its a nice day.', 'It\'s a nice day.', 'Its\' a nice day.', 'It is\' a nice day.'], 1, 'It\'s is a contraction of it is.'),
      q('Which is a comma splice?', ['I was tired, I went to bed.', 'I was tired, so I went to bed.', 'I was tired; I went to bed.', 'I was tired. I went to bed.'], 0, 'Two complete sentences are joined by only a comma.'),
      q('Which sentence has correct subject-verb agreement?', ['The dogs barks loudly.', 'She don\'t like it.', 'The list of items is long.', 'They was late.'], 2, 'The subject is list, which is singular, so it takes is.'),
      q('A semicolon can join...', ['Two closely related complete sentences', 'A verb and a noun', 'Any two words', 'A list item to nothing'], 0, 'Semicolons link independent clauses that are closely connected.'),
      q('Where does the comma belong? "After the storm passed we went outside."', ['After "storm"', 'After "passed"', 'After "we"', 'No comma is needed'], 1, 'A comma follows the introductory clause: After the storm passed, we went outside.'),
    ],
    [
      ['Comma splice', 'Two complete sentences wrongly joined by only a comma'],
      ['Semicolon', 'Joins two closely related complete sentences'],
      ['It\'s vs its', 'It\'s means it is; its shows possession'],
      ['Subject-verb agreement', 'A singular subject takes a singular verb; a plural subject takes a plural verb'],
    ],
  ),

  'analyzing-literature': T(
    `
Analyzing literature means going beyond "what happens" to ask "how does this work, and what does it mean?" You are looking for patterns and explaining the choices an author makes.

## Key ideas

- **Plot** is the sequence of events. **Theme** is a central idea or message about life that the story explores, such as "ambition can destroy." A theme is a full idea, not a single word like "love".
- **Characterization** is how an author shows who a character is. **Direct** characterization states it ("She was brave"). **Indirect** characterization shows it through the character's actions, words, thoughts and how others react.
- A **symbol** is an object, person or place that stands for a larger idea, like a caged bird representing lost freedom.
- **Point of view** is who tells the story: first person ("I"), third person limited (one character's thoughts), or third person omniscient (many minds).
- **Tone** is the author's attitude, and **mood** is the feeling a reader gets.
- **Close reading** means choosing a short passage, noticing specific words, and explaining what they suggest.

## Example

"She counted the coins twice, then folded the note and hid it under the mattress."

You could argue that this indirectly shows she is anxious about money and secretive. The evidence is the repeated counting and the hiding. Notice the pattern: observation, quotation, interpretation.

## Watch out for

Summarizing is not analyzing. If your paragraph only retells events, ask, "So what does this show?" Also use short quotations as evidence, and always explain them.

## Remember

Claim, quote, explain. A good interpretation can be defended with the text.
`,
    [
      'Theme is a central idea, not just a topic word.',
      'Indirect characterization uses actions, words and thoughts.',
      'A symbol stands for a larger idea.',
      'Support interpretations with short quotes and explain them.',
    ],
    [
      q('What is a theme?', ['The plot summary', 'A central message or idea about life that the work explores', 'The setting', 'A character\'s name'], 1, 'The theme is what the work suggests about life or people.'),
      q('Indirect characterization reveals a character through...', ['A direct statement from the narrator', 'The character\'s actions, words and thoughts', 'The book\'s cover', 'The author\'s biography'], 1, 'The reader infers traits from what a character does, says and thinks.'),
      q('What is a symbol?', ['An object, person or place that stands for a larger idea', 'A rhyming word', 'The narrator', 'A type of ending'], 0, 'Symbols carry meaning beyond their literal sense.'),
      q('"I walked home, certain no one had seen me." What point of view is this?', ['First person', 'Second person', 'Third person omniscient', 'Third person limited'], 0, 'The narrator says I, so it is first person.'),
      q('How should quotations be used in literary analysis?', ['Pasted in long blocks without comment', 'As short evidence followed by an explanation of what they show', 'They should be avoided', 'Only to summarize the plot'], 1, 'Quotes are evidence; the explanation is the analysis.'),
    ],
    [
      ['Theme', 'A central idea or message about life that a work explores'],
      ['Indirect characterization', 'Showing a character through actions, words, thoughts and reactions'],
      ['Symbol', 'Something that stands for a larger idea'],
      ['Close reading', 'Studying specific words in a short passage to explain what they suggest'],
    ],
  ),

  'persuasive-writing': T(
    `
Persuasive writing tries to change what readers think or do. Good persuasion is not just forceful; it is fair, organized and backed by evidence.

## Key ideas

- Start with a clear **claim**, a position someone could disagree with.
- Aristotle described three **appeals**. **Ethos** builds trust and credibility ("As a nurse with ten years of experience..."). **Pathos** speaks to emotion, often through a story or vivid example. **Logos** uses logic, facts and statistics.
- The strongest evidence is specific and checkable, such as a statistic from a named, reliable study, rather than "everyone knows" or "people say".
- A **counterargument** is a reasonable opposing view. A **rebuttal** responds to it, showing why your position still holds. Addressing the other side makes you more convincing, not less.
- End with a **call to action** or a clear statement of what the reader should think or do next.
- Keep the **tone** respectful. Insults and exaggeration weaken your credibility.

## Example

Claim: "Our town should add a bus line to the hospital."

Logos: the hospital is 8 km from the nearest stop and 20% of residents have no car. Pathos: a story about a patient who missed an appointment. Counterargument: "Buses are too expensive." Rebuttal: the cost per rider is lower than the taxi vouchers the town now pays.

## Watch out for

Emotion without evidence feels manipulative, and evidence without any human touch can feel cold. Balance the appeals and be honest about the limits of your evidence.

## Remember

Claim, evidence, fair treatment of the other side, and a clear ask.
`,
    [
      'Ethos = credibility, pathos = emotion, logos = logic and evidence.',
      'Use specific, checkable evidence.',
      'Answer the strongest counterargument with a rebuttal.',
      'Stay respectful and end with a clear call to action.',
    ],
    [
      q('Ethos appeals to...', ['Emotion', 'The writer\'s credibility and trustworthiness', 'Logic', 'Humor'], 1, 'Ethos is about trust: why the audience should believe you.'),
      q('A writer shares a moving personal story to make readers feel concern. Which appeal is this?', ['Ethos', 'Pathos', 'Logos', 'Syntax'], 1, 'Appeals to emotion are pathos.'),
      q('What is a counterargument?', ['An opposing view that you address', 'Your main claim', 'A type of evidence', 'The conclusion'], 0, 'It is a reasonable point the other side would make.'),
      q('Which is the strongest evidence?', ['Everyone knows it\'s true', 'A statistic from a named, reliable study', 'My cousin said so', 'It just feels right'], 1, 'Specific, sourced evidence can be checked.'),
      q('Why include a rebuttal?', ['To show you considered other views and explain why your position still holds', 'To make the essay longer', 'To end the debate by force', 'To avoid giving evidence'], 0, 'A rebuttal shows fairness and strengthens your case.'),
    ],
    [
      ['Ethos', 'Persuading by showing credibility and trustworthiness'],
      ['Pathos', 'Persuading by appealing to emotion'],
      ['Logos', 'Persuading with logic, facts and statistics'],
      ['Rebuttal', 'Your reply to a counterargument, showing why your position still holds'],
    ],
  ),

  'citing-sources': T(
    `
Citing sources tells your reader where your information came from. It gives credit to the people who did the work and lets readers check your evidence.

## Key ideas

- You must cite **quotations**, **paraphrases** and **summaries** of someone else's ideas, plus data, images and anything not **common knowledge**. Changing the wording does not remove the need to cite.
- **Common knowledge** is information most people know and that is widely documented, such as "Manila is the capital of the Philippines". If you would have to look it up, or it is a specific statistic or opinion, cite it.
- A citation has two parts: a short **in-text citation** where you use the source, and a full entry in a **reference list** (or works cited) at the end.
- Common styles include **APA**, **MLA** and **Chicago**. Each has its own format. Your teacher, school or publication tells you which to use.
- In APA, an in-text citation looks like (Santos, 2021). In MLA, it looks like (Santos 45), with a page number.
- Reference tools can format entries for you, but always check them against the style guide.

## Example

Paraphrase: "Sleep needs change with age, and teenagers need more than adults (Santos, 2021)."

Reference list entry (APA-like): Santos, R. (2021). *Teen sleep and learning*. University Press.

## Watch out for

Do not cite only direct quotes. Paraphrased ideas still belong to the original author. Also, keep your notes organized as you research, because it is hard to find a source again later.

## Remember

If the idea or data is not yours and not common knowledge, cite it in the text and list it at the end.
`,
    [
      'Cite quotations, paraphrases, summaries and data.',
      'Common knowledge does not need a citation.',
      'In-text citation plus a reference list.',
      'Follow the required style: APA, MLA or Chicago.',
    ],
    [
      q('Which usually needs a citation?', ['Water boils at 100 degrees Celsius at sea level', 'A statistic from a 2023 report', 'Your own opinion', 'The sky is blue'], 1, 'Specific data from a source must be credited. The others are common knowledge or your own view.'),
      q('You paraphrase an idea from a book. What should you do?', ['Nothing, since it is not a quotation', 'Cite it, because the idea belongs to the author', 'Add quotation marks only', 'Skip the citation if you changed every word'], 1, 'Paraphrased ideas still need credit.'),
      q('Which pair are common citation styles?', ['APA and MLA', 'HTML and CSS', 'ABC and XYZ', 'DNA and RNA'], 0, 'APA, MLA and Chicago are widely used citation styles.'),
      q('What does a reference list (works cited) contain?', ['Full details of every source you cited', 'Sources you did not use', 'A replacement for in-text citations', 'Only the titles of books you like'], 0, 'It lets readers find each source.'),
      q('Why do writers cite sources?', ['To give credit and let readers verify the evidence', 'Only to get a better grade', 'To make the text longer', 'Because of a law that applies to all essays'], 0, 'Credit and verifiability are the core reasons.'),
    ],
    [
      ['Common knowledge', 'Widely known, easily documented information that needs no citation'],
      ['In-text citation', 'A short note, like (Santos, 2021), where you use a source'],
      ['Reference list', 'The list at the end with full details of every cited source'],
      ['Citation styles', 'APA, MLA and Chicago: rules for formatting citations'],
    ],
  ),
}

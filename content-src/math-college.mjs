import { q, T } from './helpers.mjs'

export default {
  'descriptive-statistics': T(
    `
Descriptive statistics sum up a set of data with a few numbers. They tell you what is typical and how spread out the values are.

## Key ideas

- The **mean** is the average: add all the values and divide by how many there are.
- The **median** is the middle value when the data is sorted. With an even number of values, take the mean of the middle two.
- The **mode** is the value that appears most often.
- The **range** is the largest value minus the smallest. The **standard deviation** is a typical distance of values from the mean. A bigger one means more spread.
- Outliers, which are unusually large or small values, pull the mean strongly but barely move the median. That is why house prices and incomes are usually reported as medians.

## Example

Five friends earn 20, 22, 25, 28 and 30 thousand a year. Mean = 125 / 5 = 25. Median = 25 (the middle one). Range = 30 - 20 = 10.

Now one friend earns 200 instead of 30. The mean becomes (20 + 22 + 25 + 28 + 200) / 5 = 59, but the median is still 25. The mean no longer describes a typical person.

## Watch out for

Using the mean when the data is very skewed. Also, two data sets can have the same mean and look very different, so check the spread too.

## Remember

Mean, median and mode describe the centre, range and standard deviation describe the spread, and outliers can make the mean misleading.
`,
    [
      'Mean = sum divided by count; median = middle value; mode = most common.',
      'Range is the largest minus the smallest.',
      'Outliers affect the mean far more than the median.',
      'Report the median for skewed data such as incomes.',
    ],
    [
      q('What is the mean of 20, 22, 25, 28, 30?', ['22', '25', '26', '125'], 1, 'The sum is 125 and 125 / 5 = 25.'),
      q('What is the median of 3, 9, 4, 7, 5?', ['4', '5', '5.6', '9'], 1, 'Sorted: 3, 4, 5, 7, 9. The middle value is 5.'),
      q('What is the median of 2, 4, 6, 8?', ['4', '5', '6', '20'], 1, 'Take the mean of the two middle values: (4 + 6) / 2 = 5.'),
      q('Which measure is least affected by one extremely large value?', ['Mean', 'Range', 'Median', 'Total'], 2, 'The median depends on the middle position, not on how extreme the ends are.'),
      q('What is the range of 12, 7, 19, 3?', ['4', '9', '16', '41'], 2, '19 - 3 = 16.'),
    ],
    [
      ['How do you find the mean?', 'Add all values and divide by how many there are.'],
      ['What is the median?', 'The middle value of sorted data.'],
      ['Why use the median for house prices?', 'A few very expensive houses would pull the mean up; the median stays typical.'],
      ['What does standard deviation tell you?', 'How spread out the values are around the mean.'],
    ],
  ),

  'reading-statistics-in-the-news': T(
    `
News stories are full of numbers: polls, studies, percentages and risks. Learning to question them helps you separate real findings from hype.

## Key ideas

- Ask **who** was measured. A poll of 1,000 randomly chosen adults can represent a country. An online poll that anyone can click is not representative.
- The **sample size** matters, but **how the sample was chosen** matters more. Random samples avoid bias.
- A **margin of error** of 3 points means the true value is probably within 3 points of the reported number. A lead of 2 points in that poll is too close to call.
- **Relative risk** can sound scary while **absolute risk** is tiny. If a risk goes from 1 in 10,000 to 2 in 10,000, that is a 100% increase but only 1 extra case per 10,000 people.
- Ask what the comparison is. "Up 50%" from what, over what time, and compared with whom?
- Remember correlation is not causation, and one study is rarely the final word.

## Example

A headline says "Eating bacon raises cancer risk by 20%." If the usual risk is 5 in 100, a 20% relative rise gives 6 in 100. That is 1 extra case per 100 people, which is the absolute change.

## Watch out for

Cherry-picked numbers, percentages with no base number, and surveys paid for by someone who gains from the result. Always look for the original source.

## Remember

Check who was sampled, how big the effect really is in absolute terms, the margin of error, and whether the study shows cause or just correlation.
`,
    [
      'How the sample was chosen matters more than how big it is.',
      'Margin of error shows the range the true value likely lies in.',
      'Compare absolute numbers, not only relative percentages.',
      'One study rarely settles a question.',
    ],
    [
      q('A poll says A leads B by 2 points with a margin of error of 3. What can you say?', ['A is definitely ahead', 'B is definitely ahead', 'It is too close to call', 'The poll is useless'], 2, 'A 2-point lead is smaller than the margin of error, so the race could go either way.'),
      q('A risk rises from 1 in 10,000 to 2 in 10,000. What is true?', ['The risk doubled, but the absolute rise is tiny', 'The risk rose by 50%', 'The risk is now very high', 'Nothing changed'], 0, 'The relative increase is 100%, but only 1 more person in 10,000 is affected.'),
      q('Which sample is best for representing a country?', ['Readers who vote in an online poll', 'A randomly chosen group of adults', 'Friends of the researcher', 'People outside a stadium'], 1, 'Random selection avoids bias and gives everyone an equal chance of being included.'),
      q('Usual risk is 5 in 100. A 20% relative increase makes it:', ['5.2 in 100', '6 in 100', '25 in 100', '10 in 100'], 1, '20% of 5 is 1, so the new risk is 6 in 100.'),
      q('What should you look for first when you see a surprising statistic?', ['The headline font', 'The original source and how the data was gathered', 'How many people shared it', 'Whether it uses a graph'], 1, 'Knowing the source and method lets you judge if the number is trustworthy.'),
    ],
    [
      ['What is a margin of error?', 'The range around a result within which the true value probably lies.'],
      ['What is the difference between relative and absolute risk?', 'Relative risk compares two risks as a percentage; absolute risk is the actual chance, like 1 in 10,000.'],
      ['Why does sample selection matter?', 'A biased sample gives results that do not represent the whole group.'],
      ['What question should you ask about "up 50%"?', 'Up from what, over what time and compared with whom?'],
    ],
  ),

  'interest-and-loan-math': T(
    `
Interest is the price of using money. You earn it when you save and pay it when you borrow. Understanding how it works can save or cost you a lot.

## Key ideas

- **Principal** is the starting amount. The **rate** is the percentage charged per period, usually per year. **Time** is how long.
- **Simple interest** is calculated only on the principal: interest = principal x rate x time. 1,000 at 5% for 3 years earns 1,000 x 0.05 x 3 = 150.
- **Compound interest** is calculated on the principal plus the interest already earned. After each year the balance is multiplied by (1 + rate). Growth speeds up over time.
- The **Rule of 72**: divide 72 by the annual rate to estimate the years to double. At 6%, money doubles in about 12 years.
- On a **loan**, you pay back the principal plus interest, usually in equal monthly payments. A longer loan has smaller payments but more total interest.
- The **APR** or effective rate lets you compare loans fairly, because it includes fees and compounding.

## Example

Save 1,000 at 5% compounded yearly. After 1 year: 1,050. After 2 years: 1,050 x 1.05 = 1,102.50. After 3 years: about 1,157.63. That is 7.63 more than the 150 from simple interest.

## Watch out for

Credit cards and payday loans often have very high rates that compound quickly, so small balances can grow fast. Making only the minimum payment can keep you in debt for years.

## Remember

Interest on interest is what makes savings grow and debts balloon. Start early, compare the APR, and pay off high-rate debt first.
`,
    [
      'Simple interest = principal x rate x time.',
      'Compound interest earns interest on previous interest.',
      'Rule of 72: years to double is about 72 divided by the rate.',
      'A longer loan means smaller payments but more total interest.',
    ],
    [
      q('What is the simple interest on 1,000 at 5% for 3 years?', ['50', '150', '157.63', '1,150'], 1, '1,000 x 0.05 x 3 = 150.'),
      q('1,000 grows at 5% compounded yearly. What is the balance after 2 years?', ['1,100', '1,102.50', '1,105', '1,150'], 1, '1,000 x 1.05 = 1,050, and 1,050 x 1.05 = 1,102.50.'),
      q('Using the Rule of 72, about how long does money take to double at 6%?', ['6 years', '12 years', '24 years', '36 years'], 1, '72 / 6 = 12 years.'),
      q('Which statement about a longer loan is true?', ['Lower payments and less total interest', 'Lower payments but more total interest', 'Higher payments and less total interest', 'It always costs the same'], 1, 'Spreading payments out lowers each one, but interest builds up for longer.'),
      q('Which debt should you usually pay off first?', ['The one with the highest interest rate', 'The one with the smallest rate', 'The newest one', 'It makes no difference'], 0, 'The highest rate costs the most over time, so clearing it first saves the most.'),
    ],
    [
      ['What is the simple interest formula?', 'Principal x rate x time.'],
      ['What is compound interest?', 'Interest calculated on the principal and on interest already earned.'],
      ['What is the Rule of 72?', 'Divide 72 by the annual rate to estimate the years needed to double money.'],
      ['Why compare the APR?', 'It includes fees and compounding, so you can compare loans fairly.'],
    ],
  ),

  'estimation-and-reasoning': T(
    `
Not every question needs an exact answer. Estimation lets you check if a result is reasonable, make quick decisions and spot mistakes before they cost you.

## Key ideas

- **Rounding** simplifies numbers so you can work in your head. 4,860 x 21 is about 5,000 x 20 = 100,000.
- A good estimate rounds to numbers that are easy to compute with, like multiples of 10, 100 or 1,000.
- **Benchmarks** are familiar reference values: a door is about 2 m tall, a litre of water weighs about 1 kg, and a person walks about 5 km in an hour.
- **Fermi estimates** break a big unknown question into small guessable pieces. How many piano tuners are in a city? Estimate the population, pianos per person and tunings per year, and multiply.
- Use estimates to **sanity check** a calculator or spreadsheet result. If the answer is 1,000 times bigger or smaller than expected, something went wrong.
- Know the difference between precise and accurate. Reporting 3.14159 for a rough guess pretends to be more certain than you are.

## Example

You buy 3 items at 49.90, 19.95 and 102. Round them to 50, 20 and 100. The total is about 170. If the till says 270, you know to check the receipt.

How many hours in a year? 24 x 365 is about 24 x 400 = 9,600, a little high. The real value is 8,760.

## Watch out for

Rounding everything the same way. If you always round up, your total will be too high. Mix them or round to the nearest value.

## Remember

Make a quick guess before you calculate, then compare. A rough answer in your head is the best defence against a wrong one on the screen.
`,
    [
      'Round to easy numbers to estimate in your head.',
      'Use benchmarks and break big questions into small ones.',
      'Estimate first so you can sanity check the exact answer.',
      'Do not report more precision than you really have.',
    ],
    [
      q('About what is 4,860 x 21?', ['10,000', '100,000', '1,000,000', '1,000'], 1, 'Round to 5,000 x 20 = 100,000.'),
      q('Items cost 49.90, 19.95 and 102. About what is the total?', ['120', '170', '270', '200'], 1, 'Round to 50 + 20 + 100 = 170.'),
      q('A calculator shows 270 for that same total. What should you do?', ['Trust it', 'Check it, since it is far from your estimate', 'Round it to 300', 'Ignore your estimate'], 1, 'The big gap from 170 signals a mistake somewhere.'),
      q('What is a Fermi estimate?', ['An exact measurement', 'Breaking a big unknown into small guessable parts', 'A rounding error', 'A type of graph'], 1, 'Fermi estimates multiply a chain of rough guesses to reach a reasonable answer.'),
      q('About how many hours are in a year?', ['3,650', '8,760', '87,600', '876,000'], 1, '24 x 365 = 8,760 hours.'),
    ],
    [
      ['Why estimate before calculating?', 'So you can tell whether the exact answer is reasonable.'],
      ['What is a benchmark?', 'A familiar reference value, like a door being about 2 m tall.'],
      ['What is a Fermi estimate?', 'A rough answer built by multiplying several simple guesses.'],
      ['What does a very big gap between your estimate and result mean?', 'There is probably a mistake to find.'],
    ],
  ),

  'logic-and-problem-solving': T(
    `
Logic is the skill of reasoning from facts to a sound conclusion. Problem solving is a method for tackling anything that does not have an obvious answer, in math, work or daily life.

## Key ideas

- An **argument** has **premises** (the reasons) and a **conclusion**. It is **valid** if the conclusion must be true when the premises are true. It is **sound** if it is valid and the premises are actually true.
- **If P then Q** means that when P is true, Q is true. It does not say that if Q is true, P must be. "If it rains, the street is wet" does not mean "a wet street means it rained."
- **Counterexample**: one case that breaks a claim proves it false. To disprove "all birds fly," find a penguin.
- A common problem solving method: **understand** the problem, make a **plan**, **carry it out**, then **look back** and check.
- Useful strategies: draw a picture or table, work backwards, try a simpler case, look for a pattern, guess and check, or break the problem into smaller parts.

## Example

You have a 5-litre jug and a 3-litre jug and need exactly 4 litres. Fill the 5, pour into the 3 (2 litres remain in the 5), empty the 3, pour in the 2 litres, fill the 5 again, and top up the 3 (which needs only 1). That leaves 4 litres in the 5-litre jug.

A pattern: 2, 4, 8, 16... Each term doubles, so the next is 32.

## Watch out for

**Affirming the consequent** is the mistake in the street example above. Also watch for assuming a pattern from too few examples; 1, 2, 4 could be doubling or something else.

## Remember

Test an argument by asking whether the premises force the conclusion. For a hard problem, understand it, plan, try, then check by looking back.
`,
    [
      'A valid argument must have a true conclusion if its premises are true.',
      '"If P then Q" does not mean "if Q then P".',
      'One counterexample disproves a general claim.',
      'Problem solving: understand, plan, carry out, look back.',
    ],
    [
      q('"If it rains, the street is wet." The street is wet. What can you conclude?', ['It rained', 'It did not rain', 'Nothing for certain, since something else could have wet it', 'The street is dry'], 2, 'The statement only goes one way. A street cleaner could also have wet it.'),
      q('Which single case disproves "all birds can fly"?', ['A sparrow', 'A penguin', 'An eagle', 'A parrot'], 1, 'A penguin is a bird that cannot fly, so it is a counterexample.'),
      q('What is the next number: 2, 4, 8, 16, ...?', ['18', '24', '32', '64'], 2, 'Each number doubles, so 16 x 2 = 32.'),
      q('What is the last step of a good problem-solving method?', ['Guessing', 'Looking back to check the answer', 'Starting again', 'Asking someone'], 1, 'Looking back confirms the answer makes sense and shows what you learned.'),
      q('What makes an argument sound?', ['It is long', 'It is valid and its premises are true', 'It sounds convincing', 'It has a conclusion'], 1, 'Sound means the reasoning is valid and the starting facts are actually true.'),
    ],
    [
      ['What is a premise?', 'A statement offered as a reason in an argument.'],
      ['What is a counterexample?', 'One case that shows a general claim is false.'],
      ['What are the four steps of problem solving?', 'Understand, plan, carry out the plan, look back.'],
      ['What is the difference between valid and sound?', 'Valid: the conclusion follows from the premises. Sound: it is valid and the premises are true.'],
    ],
  ),
}

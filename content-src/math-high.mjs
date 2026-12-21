import { q, T } from './helpers.mjs'

export default {
  'linear-equations': T(
    `
A linear equation describes a steady, straight-line relationship, like a taxi fare that adds the same amount for every kilometre. Learning to solve and graph them helps with budgets, pricing and predictions.

## Key ideas

- To solve a one-variable equation, do the same operation to both sides until the variable is alone. For 2x + 3 = 11: subtract 3 to get 2x = 8, then divide by 2 to get x = 4.
- If the variable appears on both sides, gather the variable terms on one side first. 5x - 2 = 3x + 6 becomes 2x = 8, so x = 4.
- A **linear equation in two variables** is written y = mx + b. The number **m** is the **slope** (how steeply the line rises per step right) and **b** is the **y-intercept** (where the line crosses the y-axis).
- Slope = rise / run, or the change in y divided by the change in x.
- Check any answer by substituting it back into the original equation.

## Example

A taxi charges a 50 starting fee plus 12 per kilometre. The cost is y = 12x + 50. For a 7 km trip, y = 12 x 7 + 50 = 134.

How far can you go with 200? Solve 12x + 50 = 200. Subtract 50: 12x = 150. Divide by 12: x = 12.5 km.

## Watch out for

When you multiply or divide both sides by a negative number in an inequality, the sign flips. Also, subtract the same amount from both sides, not just one.

## Remember

Keep both sides balanced and undo operations in reverse order. In y = mx + b, m is the rate of change and b is the starting value.
`,
    [
      'Do the same thing to both sides of an equation.',
      'In y = mx + b, m is the slope and b is the y-intercept.',
      'Slope = rise / run.',
      'Always check your answer by substituting it back in.',
    ],
    [
      q('Solve 2x + 3 = 11.', ['x = 3', 'x = 4', 'x = 7', 'x = 14'], 1, 'Subtract 3 to get 2x = 8, then divide by 2 to get x = 4.'),
      q('Solve 5x - 2 = 3x + 6.', ['x = 2', 'x = 3', 'x = 4', 'x = 8'], 2, 'Subtract 3x from both sides: 2x - 2 = 6. Add 2: 2x = 8, so x = 4.'),
      q('In y = 3x + 7, what is the slope?', ['7', '3', '10', '21'], 1, 'In y = mx + b, the number multiplying x is the slope.'),
      q('A taxi costs y = 12x + 50. What is the cost of a 7 km trip?', ['84', '134', '62', '119'], 1, '12 x 7 = 84, plus 50 is 134.'),
      q('What does b represent in y = mx + b?', ['The slope', 'The x-intercept', 'The y-intercept', 'The area'], 2, 'b is where the line crosses the y-axis, the starting value.'),
    ],
    [
      ['What is the slope?', 'How much y changes for each 1 step in x: rise over run.'],
      ['What is the y-intercept?', 'The value of y where the line crosses the y-axis (when x = 0).'],
      ['How do you solve 2x + 3 = 11?', 'Subtract 3, then divide by 2: x = 4.'],
      ['How can you check a solution?', 'Substitute it back into the original equation.'],
    ],
  ),

  'geometry-essentials': T(
    `
Geometry studies shapes, angles and space. It shows up in building, design, navigation and art.

## Key ideas

- Angles are measured in degrees. A **right angle** is 90 degrees, a **straight line** is 180, and a full turn is 360. An **acute** angle is under 90 and an **obtuse** angle is between 90 and 180.
- The angles inside any triangle add up to 180 degrees. In any four-sided shape (quadrilateral) they add up to 360 degrees.
- **Parallel** lines never meet and stay the same distance apart. **Perpendicular** lines meet at a right angle.
- **Similar** shapes have the same shape but different sizes. Their matching sides are in the same ratio. **Congruent** shapes are identical in shape and size.
- The **Pythagorean theorem**: in a right triangle, a x a + b x b = c x c, where c is the longest side (the hypotenuse), opposite the right angle.

## Example

A triangle has angles 50 and 70 degrees. The third is 180 - 50 - 70 = 60 degrees.

A ladder leans against a wall. Its foot is 3 m from the wall, and it reaches 4 m up. The ladder length c satisfies 3 x 3 + 4 x 4 = 9 + 16 = 25, so c = 5 m (because 5 x 5 = 25).

## Watch out for

The Pythagorean theorem only works for right triangles. And c is always the longest side, never one of the two shorter sides.

## Remember

Triangles have 180 degrees inside, quadrilaterals have 360, right triangles follow the Pythagorean theorem, and similar shapes scale evenly.
`,
    [
      'Angles in a triangle add up to 180 degrees; in a quadrilateral, 360.',
      'A right angle is 90 degrees; a straight line is 180.',
      'Pythagoras: a x a + b x b = c x c in a right triangle.',
      'Similar shapes have sides in the same ratio.',
    ],
    [
      q('A triangle has angles 50 and 70 degrees. What is the third?', ['50', '60', '70', '120'], 1, '180 - 50 - 70 = 60 degrees.'),
      q('A right triangle has shorter sides 3 and 4. How long is the hypotenuse?', ['5', '6', '7', '12'], 0, '9 + 16 = 25, and the square root of 25 is 5.'),
      q('What is an obtuse angle?', ['Exactly 90 degrees', 'Less than 90 degrees', 'Between 90 and 180 degrees', 'Exactly 180 degrees'], 2, 'Obtuse angles are bigger than a right angle but less than a straight line.'),
      q('What do the angles in a quadrilateral add up to?', ['180', '270', '360', '540'], 2, 'A four-sided shape has 360 degrees in total.'),
      q('Two similar triangles have a scale ratio of 1:2. If a side of the small one is 5, the matching side of the big one is:', ['2.5', '7', '10', '25'], 2, 'The big triangle is twice as large, so 5 x 2 = 10.'),
    ],
    [
      ['What do triangle angles add up to?', '180 degrees.'],
      ['What is the Pythagorean theorem?', 'In a right triangle, a x a + b x b = c x c, where c is the hypotenuse.'],
      ['What are perpendicular lines?', 'Lines that meet at a right angle (90 degrees).'],
      ['What is the difference between similar and congruent shapes?', 'Similar shapes have the same shape but may differ in size; congruent shapes are identical in size and shape.'],
    ],
  ),

  'probability-basics': T(
    `
Probability measures how likely something is to happen. It helps you judge risks, understand games of chance and avoid common mistakes about luck.

## Key ideas

- Probability is a number from 0 (impossible) to 1 (certain). It can also be written as a fraction or percent. A fair coin landing heads has a probability of 1/2, or 50%.
- For equally likely outcomes: probability = (number of favourable outcomes) / (total number of outcomes). Rolling a 5 on a six-sided die is 1/6.
- The probabilities of all possible outcomes add up to 1. So P(not A) = 1 - P(A). The chance of not rolling a 5 is 5/6.
- For **independent** events (one does not affect the other), multiply: the chance of two heads in a row is 1/2 x 1/2 = 1/4.
- **Expected value** and long-run frequencies tell you what happens over many tries, not on a single try.

## Example

A bag has 3 red and 7 blue marbles. The probability of drawing red is 3/10, or 30%. The probability of not red is 7/10.

Roll a die twice. The chance of two sixes is 1/6 x 1/6 = 1/36.

## Watch out for

The **gambler's fallacy**: after five heads in a row, a fair coin is not "due" for tails. Each flip is independent, so the chance is still 1/2. Also, a result like "30% chance of rain" does not mean it will rain for 30% of the day.

## Remember

Probability runs from 0 to 1, it is favourable over total outcomes, and independent events multiply. Past results do not change the odds of a fair, independent event.
`,
    [
      'Probability ranges from 0 (impossible) to 1 (certain).',
      'P = favourable outcomes / total outcomes, for equally likely cases.',
      'P(not A) = 1 - P(A); independent events multiply.',
      'Past flips do not change the next flip of a fair coin.',
    ],
    [
      q('What is the probability of rolling a 5 on a fair six-sided die?', ['1/5', '1/6', '5/6', '1/2'], 1, 'One favourable outcome out of six equally likely outcomes.'),
      q('A bag holds 3 red and 7 blue marbles. What is the chance of drawing red?', ['3/7', '3/10', '7/10', '1/3'], 1, '3 red out of 10 marbles in total.'),
      q('What is the chance of two heads in a row with a fair coin?', ['1/2', '1/3', '1/4', '2/4 plus 1'], 2, 'Multiply independent events: 1/2 x 1/2 = 1/4.'),
      q('A coin lands heads five times in a row. What is the chance the next flip is tails?', ['More than 1/2', 'Less than 1/2', 'Exactly 1/2', 'Exactly 1'], 2, 'Each flip is independent, so it is still 1/2.'),
      q('The chance of rain is 0.3. What is the chance of no rain?', ['0.3', '0.5', '0.7', '1.3'], 2, '1 - 0.3 = 0.7.'),
    ],
    [
      ['What is the range of probability?', 'From 0 (impossible) to 1 (certain).'],
      ['How do you find the probability for equally likely outcomes?', 'Favourable outcomes divided by total outcomes.'],
      ['What is the gambler\'s fallacy?', 'The mistaken belief that past results of independent events change the next one.'],
      ['How do you find P(not A)?', '1 minus P(A).'],
    ],
  ),

  'data-and-graphs': T(
    `
Data is information collected from the world. Graphs turn it into pictures so patterns are easier to see. Choosing and reading the right graph is a skill you use in news, school and work.

## Key ideas

- **Categorical** data sorts things into groups, like favourite colour. **Numerical** data is measured or counted, like height or number of siblings.
- A **bar chart** compares amounts across categories. A **line graph** shows change over time. A **pie chart** shows parts of a whole that add up to 100%. A **histogram** shows how numerical data is spread across ranges. A **scatter plot** shows whether two numbers are related.
- Always check the **title, labels and units**, and look at the **scale** on the axes.
- **Correlation** means two things move together. It does not prove that one causes the other.
- A good graph is honest: it starts bars at zero, uses even scales and does not hide data.

## Example

A line graph of monthly sales rises from 100 in January to 160 in June. The change is 60, which is 60/100 = 60% growth over five months.

A scatter plot shows that ice cream sales and sunburn cases rise together. That is correlation, but ice cream does not cause sunburn. Hot weather causes both.

## Watch out for

Misleading graphs. If a bar chart's axis starts at 90 instead of 0, a tiny difference can look huge. Check the numbers on the axis before you trust the shape.

## Remember

Pick the graph that fits the question, read the labels and scale first, and never assume that two things moving together means one causes the other.
`,
    [
      'Bar charts compare categories; line graphs show change over time.',
      'Pie charts show parts of a whole; scatter plots show relationships.',
      'Correlation does not mean causation.',
      'Always check the axes and scale before trusting a graph.',
    ],
    [
      q('Which graph best shows how temperature changes over a week?', ['Pie chart', 'Line graph', 'Scatter of names', 'Table of colours'], 1, 'Line graphs are made to show change over time.'),
      q('Sales rise from 100 in January to 160 in June. What is the percent growth?', ['6%', '16%', '60%', '160%'], 2, 'The change is 60, and 60 / 100 = 60%.'),
      q('Ice cream sales and sunburns rise together. What does this show?', ['Ice cream causes sunburn', 'Sunburn causes ice cream sales', 'They are correlated, and something else may cause both', 'The data must be wrong'], 2, 'Correlation is not causation. Hot weather is the likely common cause.'),
      q('Which is numerical data?', ['Favourite colour', 'Country of birth', 'Number of siblings', 'Type of pet'], 2, 'Number of siblings is a count. The others are categories.'),
      q('Why can a bar chart with an axis starting at 90 be misleading?', ['It uses colour', 'Small differences look huge', 'It has too many bars', 'It cannot show percentages'], 1, 'Cutting off the axis exaggerates small differences between the bars.'),
    ],
    [
      ['When do you use a line graph?', 'To show how something changes over time.'],
      ['What is the difference between correlation and causation?', 'Correlation means two things move together; causation means one makes the other happen.'],
      ['What does a pie chart show?', 'Parts of a whole that add up to 100%.'],
      ['What should you check on a graph first?', 'The title, labels, units and the scale of the axes.'],
    ],
  ),

  'exponents-and-roots': T(
    `
Exponents are a short way to write repeated multiplication. Roots undo exponents. They show up in compound growth, areas, and very large or very small numbers.

## Key ideas

- 2^5 means 2 x 2 x 2 x 2 x 2 = 32. The 2 is the **base** and 5 is the **exponent** (or power). We say "2 to the power of 5".
- A number to the power of 2 is **squared**, and to the power of 3 is **cubed**. 4 squared is 16, and 3 cubed is 27.
- Any number to the power of 0 is 1, and to the power of 1 is itself.
- When multiplying with the same base, add the exponents: 2^3 x 2^4 = 2^7. When dividing, subtract them: 2^7 / 2^3 = 2^4.
- A **square root** undoes squaring. The square root of 49 is 7, since 7 x 7 = 49. A **cube root** undoes cubing: the cube root of 27 is 3.
- **Scientific notation** writes big numbers as a number between 1 and 10 times a power of 10: 5,200,000 = 5.2 x 10^6.

## Example

A video is shared with 2 people on day 1, and each of them shares with 2 more people each day. After 10 days, 2^10 = 1,024 people have it. Exponential growth is fast.

What is the side of a square garden with area 64? The square root of 64 is 8, so each side is 8 m.

## Watch out for

(-3)^2 is 9, but -3^2 means -(3^2) = -9. Also, 2^3 is not 2 x 3 = 6; it is 2 x 2 x 2 = 8.

## Remember

An exponent counts how many times to multiply the base by itself, and a root undoes it. Powers of 10 make huge numbers easy to write.
`,
    [
      'An exponent says how many times to multiply the base by itself.',
      'Anything to the power of 0 is 1.',
      'Same base: add exponents when multiplying, subtract when dividing.',
      'A square root undoes squaring.',
    ],
    [
      q('What is 2^5?', ['10', '25', '32', '64'], 2, '2 x 2 x 2 x 2 x 2 = 32.'),
      q('What is the square root of 49?', ['6', '7', '8', '24.5'], 1, '7 x 7 = 49.'),
      q('What is 2^3 x 2^4?', ['2^7', '2^12', '4^7', '2^1'], 0, 'Add the exponents when you multiply the same base: 3 + 4 = 7.'),
      q('What is 5,200,000 in scientific notation?', ['52 x 10^5', '5.2 x 10^6', '5.2 x 10^5', '0.52 x 10^6'], 1, 'Move the decimal point six places to get 5.2 x 10^6.'),
      q('What is any non-zero number to the power of 0?', ['0', '1', 'The number itself', 'Undefined'], 1, 'Any non-zero number raised to the power of 0 equals 1.'),
    ],
    [
      ['What does 2^5 mean?', '2 x 2 x 2 x 2 x 2 = 32.'],
      ['What is a square root?', 'A number that gives the original when multiplied by itself: the square root of 49 is 7.'],
      ['What is 10^3?', '1,000.'],
      ['What is the rule for multiplying powers with the same base?', 'Add the exponents.'],
    ],
  ),
}

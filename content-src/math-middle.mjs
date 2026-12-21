import { q, T } from './helpers.mjs'

export default {
  'decimals-and-percentages': T(
    `
Decimals and percentages are two more ways to write fractions. You meet them whenever you see prices, discounts, test scores and interest rates.

## Key ideas

- A **decimal** uses a point to separate whole numbers from parts. The places after the point are tenths, hundredths, thousandths. So 0.75 means 7 tenths and 5 hundredths, which is 75/100.
- A **percent** means "out of 100". 75% is 75/100, which is the same as 0.75 and 3/4.
- To change a percent to a decimal, divide by 100 (move the point two places left). 8% = 0.08.
- To find a percent of a number, turn it into a decimal and multiply. 20% of 150 is 0.20 x 150 = 30.
- To line up decimals when adding or subtracting, match the points.

## Example

A jacket costs 1,200 and is 25% off. The discount is 0.25 x 1,200 = 300. The sale price is 1,200 - 300 = 900.

To find what percent 18 is of 24, divide: 18 / 24 = 0.75, and 0.75 = 75%.

## Watch out for

0.5 and 0.50 are the same number, but 0.5 and 0.05 are not. The 0.05 is only five hundredths. A "percent off" also does not stack the way you may expect: 10% off then another 10% off is 19% off, not 20%.

## Remember

Fractions, decimals and percentages are three names for the same quantities. Convert to a decimal to calculate, and to a percent when you want to compare or explain.
`,
    [
      'Percent means out of 100: 75% = 75/100 = 0.75.',
      'To get a percent of a number, multiply by the decimal form.',
      'To find what percent A is of B, divide A by B and multiply by 100.',
      'Line up the decimal points when adding or subtracting.',
    ],
    [
      q('What is 35% as a decimal?', ['3.5', '0.35', '0.035', '35'], 1, 'Divide by 100: 35 / 100 = 0.35.'),
      q('What is 20% of 150?', ['20', '25', '30', '75'], 2, '0.20 x 150 = 30.'),
      q('A 1,200 jacket is 25% off. What is the sale price?', ['300', '900', '925', '1,175'], 1, 'The discount is 0.25 x 1,200 = 300, so the price is 1,200 - 300 = 900.'),
      q('Which is the largest?', ['0.5', '0.45', '0.405', '0.05'], 0, '0.5 equals 0.500, which is more than 0.450, 0.405 and 0.050.'),
      q('What percent of 24 is 18?', ['18%', '42%', '75%', '80%'], 2, '18 / 24 = 0.75, which is 75%.'),
    ],
    [
      ['What does percent mean?', 'Out of 100.'],
      ['Write 3/4 as a decimal and percent.', '0.75 and 75%.'],
      ['How do you find 10% of a number?', 'Divide it by 10.'],
      ['How do you change a percent to a decimal?', 'Divide by 100, moving the decimal point two places left.'],
    ],
  ),

  'ratios-and-proportions': T(
    `
A ratio compares two amounts. A proportion says two ratios are equal. Recipes, maps, speed and prices per item all use them.

## Key ideas

- A ratio can be written 3:2, "3 to 2", or 3/2. It compares quantities of the same kind, like 3 cups of flour to 2 cups of sugar.
- Ratios can be simplified like fractions: 12:8 = 3:2.
- A **rate** compares different units, like 60 km per 1 hour or 5 pesos per candy. A **unit rate** has 1 in the second part.
- A **proportion** is an equation of two equal ratios, like 3/2 = 6/4.
- To solve a proportion, find the number that scales one ratio into the other, or **cross-multiply**: for a/b = c/d, a x d = b x c.

## Example

A recipe uses 2 cups of rice for 6 servings. How much rice for 15 servings? Servings go up by 2.5 times (15 / 6), so rice goes up the same way: 2 x 2.5 = 5 cups.

Which is the better buy: 4 pens for 60, or 10 pens for 140? Unit prices are 60 / 4 = 15 each and 140 / 10 = 14 each. The 10-pack is cheaper per pen.

## Watch out for

Compare in the same order. A ratio of 3 boys to 2 girls is not the same as 3 girls to 2 boys.

## Remember

A ratio compares amounts, a rate compares different units, and a proportion says two ratios match. Find the unit rate to compare deals fairly.
`,
    [
      'A ratio compares two quantities and can be simplified like a fraction.',
      'A unit rate shows the amount per 1, which makes comparing easy.',
      'A proportion says two ratios are equal.',
      'Keep the same order when comparing quantities.',
    ],
    [
      q('Simplify the ratio 12:8.', ['6:4', '3:2', '4:3', '2:3'], 1, 'Divide both numbers by 4 to get 3:2.'),
      q('2 cups of rice make 6 servings. How many cups make 15 servings?', ['4', '5', '6', '7.5'], 1, '15 servings is 2.5 times 6, so use 2 x 2.5 = 5 cups.'),
      q('Which is the better buy?', ['4 pens for 60', '10 pens for 140', 'They cost the same', 'Not enough information'], 1, '60 / 4 = 15 each, while 140 / 10 = 14 each. The 10-pack is cheaper per pen.'),
      q('A car travels 150 km in 3 hours. What is its unit rate?', ['3 km per hour', '30 km per hour', '50 km per hour', '450 km per hour'], 2, '150 / 3 = 50 km per hour.'),
      q('If 3/5 = x/20, what is x?', ['4', '8', '12', '15'], 2, 'The bottom went from 5 to 20, which is 4 times, so x = 3 x 4 = 12.'),
    ],
    [
      ['What is a ratio?', 'A comparison of two quantities, like 3:2.'],
      ['What is a unit rate?', 'A rate with 1 as the second quantity, like 50 km per 1 hour.'],
      ['What is a proportion?', 'An equation that says two ratios are equal.'],
      ['How do you compare two prices fairly?', 'Work out the price per single item for each.'],
    ],
  ),

  'negative-numbers': T(
    `
Negative numbers are numbers less than zero. You see them in temperatures below freezing, bank balances that are overdrawn, and floors below ground level.

## Key ideas

- On a **number line**, zero sits in the middle. Positives go to the right and negatives go to the left. The further right a number is, the greater it is: -2 > -5.
- The **absolute value** of a number is its distance from zero, so |-7| = 7 and |7| = 7.
- To add a negative, move left. To subtract a negative, move right. 3 + (-5) = -2, and 3 - (-5) = 8.
- Multiplying or dividing: two numbers with the same sign give a positive answer, and different signs give a negative answer. (-4) x (-3) = 12, but (-4) x 3 = -12.
- Opposites add up to zero: 6 + (-6) = 0.

## Example

The temperature at night is -4 degrees, and by noon it rises by 11 degrees. -4 + 11 = 7 degrees.

Which is colder, -8 or -3? On the number line -8 is further left, so -8 is colder.

## Watch out for

A bigger-looking negative number is actually smaller. -10 is less than -2. Also, subtracting a negative number is the same as adding: 5 - (-2) is 5 + 2, which is 7.

## Remember

Negative numbers live to the left of zero. Think of the number line for adding and subtracting, and remember: same signs multiply to positive, different signs to negative.
`,
    [
      'Negative numbers are less than zero; further left on the number line means smaller.',
      'Absolute value is the distance from zero.',
      'Subtracting a negative is the same as adding a positive.',
      'Same signs multiply to a positive; different signs to a negative.',
    ],
    [
      q('Which is the smallest?', ['-2', '-10', '0', '3'], 1, '-10 is furthest to the left on the number line.'),
      q('What is 3 + (-5)?', ['-8', '-2', '2', '8'], 1, 'Start at 3 and move 5 to the left to land on -2.'),
      q('What is 5 - (-2)?', ['3', '-3', '7', '-7'], 2, 'Subtracting a negative is adding: 5 + 2 = 7.'),
      q('What is (-4) x (-3)?', ['-12', '-7', '7', '12'], 3, 'Two negatives multiply to a positive, so the answer is 12.'),
      q('The temperature is -4 degrees and rises by 11 degrees. What is it now?', ['-15', '-7', '7', '15'], 2, '-4 + 11 = 7 degrees.'),
    ],
    [
      ['What is absolute value?', 'The distance of a number from zero. |-7| = 7.'],
      ['What is 5 - (-2)?', '7.'],
      ['What is the sign of (-3) x 4?', 'Negative, giving -12. Different signs make a negative.'],
      ['Which is greater, -2 or -5?', '-2, because it is further right on the number line.'],
    ],
  ),

  'intro-to-algebra': T(
    `
Algebra uses letters to stand for numbers we do not know yet. It lets us write a rule once and use it for any numbers.

## Key ideas

- A **variable** is a letter, like x or n, that stands for a number. An **expression** combines numbers, variables and operations, like 3x + 2. An **equation** has an equals sign, like 3x + 2 = 11.
- In 3x, the number 3 is the **coefficient**, and it means 3 times x.
- To **evaluate** an expression, put in a number for the variable. If x = 4, then 3x + 2 = 3 x 4 + 2 = 14.
- To **solve** an equation, do the same thing to both sides until the variable is alone. Whatever you do to one side, do to the other so the equation stays balanced.
- Do operations in order: brackets, then multiplying and dividing, then adding and subtracting.

## Example

Solve x + 7 = 15. To undo adding 7, subtract 7 from both sides. x = 8.

Solve 3x = 21. To undo multiplying by 3, divide both sides by 3. x = 7.

A word problem: "A number plus 5 is 12." Write n + 5 = 12, so n = 7.

## Watch out for

Writing 3x does not mean the digits 3 and x joined together. It means 3 times x. And do not forget the order of operations: 2 + 3 x 4 is 14, not 20.

## Remember

A variable is a stand-in for an unknown number. Keep equations balanced, and undo each operation with its opposite to find the answer.
`,
    [
      'A variable is a letter that stands for a number.',
      'Evaluate by replacing the variable with a number.',
      'Solve by doing the same operation to both sides.',
      'Follow the order of operations: brackets, multiply or divide, then add or subtract.',
    ],
    [
      q('If x = 4, what is 3x + 2?', ['9', '12', '14', '20'], 2, '3 x 4 = 12, plus 2 is 14.'),
      q('Solve x + 7 = 15.', ['6', '8', '22', '105'], 1, 'Subtract 7 from both sides: x = 8.'),
      q('Solve 3x = 21.', ['7', '18', '24', '63'], 0, 'Divide both sides by 3 to get x = 7.'),
      q('What is 2 + 3 x 4?', ['14', '20', '24', '9'], 0, 'Multiply first: 3 x 4 = 12, then add 2 to get 14.'),
      q('"A number plus 5 is 12." Which equation matches?', ['n - 5 = 12', 'n + 5 = 12', '5n = 12', 'n = 12 + 5'], 1, 'Plus 5 is 12 translates to n + 5 = 12.'),
    ],
    [
      ['What is a variable?', 'A letter that stands for an unknown or changing number.'],
      ['What does 3x mean?', '3 times x.'],
      ['How do you keep an equation balanced?', 'Do the same thing to both sides.'],
      ['What is 2 + 3 x 4?', '14, because multiplication comes before addition.'],
    ],
  ),

  'area-and-volume': T(
    `
Area measures how much flat surface a shape covers. Volume measures how much space a solid object takes up. Both help with real jobs: tiling a floor, painting a wall or filling a tank.

## Key ideas

- **Perimeter** is the distance around a shape. **Area** is the space inside it, measured in square units like square metres (m2).
- Rectangle: area = length x width. Square: side x side.
- Triangle: area = half of base x height. A triangle is half of a matching rectangle.
- Circle: the distance around is the **circumference**, 2 x pi x radius, and the area is pi x radius x radius. Pi is about 3.14.
- **Volume** is measured in cubic units, like cubic centimetres (cm3). A box: length x width x height.

## Example

A room is 5 m long and 4 m wide. Area = 5 x 4 = 20 m2, so you need 20 square metres of floor tiles. Perimeter = 2 x (5 + 4) = 18 m, which is how much skirting board goes around the walls.

A fish tank is 50 cm long, 30 cm wide and 40 cm high. Volume = 50 x 30 x 40 = 60,000 cm3.

A triangle with base 10 and height 6 has area 0.5 x 10 x 6 = 30.

## Watch out for

Do not mix units. If one side is in metres and the other in centimetres, convert first. And do not confuse area (m2) with perimeter (m).

## Remember

Area covers a surface in square units, volume fills a space in cubic units, and perimeter is the length around. Pick the right formula and keep the units the same.
`,
    [
      'Rectangle area = length x width; triangle area = half of base x height.',
      'Perimeter is distance around; area is space inside.',
      'Box volume = length x width x height.',
      'Area uses square units; volume uses cubic units.',
    ],
    [
      q('What is the area of a rectangle 5 m long and 4 m wide?', ['9 m2', '18 m2', '20 m2', '40 m2'], 2, '5 x 4 = 20 square metres.'),
      q('What is the perimeter of that same rectangle?', ['9 m', '18 m', '20 m', '24 m'], 1, '2 x (5 + 4) = 18 m.'),
      q('A triangle has base 10 and height 6. What is its area?', ['16', '30', '60', '120'], 1, 'Half of 10 x 6 is 30.'),
      q('A box is 50 cm long, 30 cm wide and 40 cm high. What is its volume?', ['120 cm3', '6,000 cm3', '60,000 cm3', '1,500 cm3'], 2, '50 x 30 x 40 = 60,000 cubic centimetres.'),
      q('Which unit is used for volume?', ['Square metres', 'Metres', 'Cubic centimetres', 'Degrees'], 2, 'Volume measures 3D space, so it uses cubic units.'),
    ],
    [
      ['What is the area of a rectangle?', 'Length x width.'],
      ['What is the area of a triangle?', 'Half of the base x the height.'],
      ['What is volume?', 'The amount of space a solid takes up, in cubic units.'],
      ['What is perimeter?', 'The distance all the way around a shape.'],
    ],
  ),
}

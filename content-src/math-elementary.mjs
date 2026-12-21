import { q, T } from './helpers.mjs'

export default {
  'counting-and-place-value': T(
    `
Numbers are made from just ten digits: 0, 1, 2, 3, 4, 5, 6, 7, 8 and 9. What makes a number big or small is where each digit sits. That is called **place value**.

## Key ideas

- Counting means saying numbers in order: 1, 2, 3, 4. You can also count by 2s, 5s and 10s, which is called **skip counting**.
- In a number, each place is worth ten times more than the place to its right: ones, tens, hundreds, thousands.
- The digit 0 is a **placeholder**. It holds a place open so the other digits keep their value. 305 has no tens, so a 0 sits in the tens place.
- To compare numbers, look at the leftmost digit first. The symbol > means "greater than" and < means "less than".

## Example

Take the number 3,482. The 3 is in the thousands place, so it means 3,000. The 4 means 400, the 8 means 80, and the 2 means 2. Add them up: 3,000 + 400 + 80 + 2 = 3,482. This is called **expanded form**.

Now compare 3,482 and 3,519. Both start with 3 thousands. Next, 4 hundreds is less than 5 hundreds, so 3,482 < 3,519.

## Watch out for

The same digit can be worth very different amounts. The 5 in 50 is worth fifty, but the 5 in 500 is worth five hundred. Always check which place a digit is in.

## Remember

A digit's value depends on its place, and each place is ten times the one on its right. Compare numbers from the left, and use 0 to hold empty places.
`,
    [
      'Each place is worth ten times the place to its right.',
      'Zero is a placeholder that keeps other digits in the right place.',
      'Skip counting means counting by 2s, 5s, 10s and so on.',
      'Compare numbers starting from the leftmost digit.',
    ],
    [
      q('What is the value of the 7 in 4,732?', ['7', '70', '700', '7,000'], 2, 'The 7 is in the hundreds place, so it is worth 700.'),
      q('Which number is the greatest?', ['989', '1,001', '999', '98'], 1, '1,001 has four digits, so it is larger than every three-digit number here.'),
      q('What is 6,000 + 500 + 4 in standard form?', ['654', '6,504', '6,540', '65,004'], 1, 'There are 6 thousands, 5 hundreds, no tens and 4 ones, so 6,504.'),
      q('Count by 5s: 15, 20, 25, __. What comes next?', ['26', '28', '30', '35'], 2, 'Adding 5 to 25 gives 30.'),
      q('What does the zero do in 305?', ['It makes the number smaller', 'It holds the empty tens place', 'It is not needed', 'It means ten'], 1, '305 has 3 hundreds, no tens and 5 ones. The zero keeps the 3 in the hundreds place.'),
    ],
    [
      ['What is place value?', 'The value a digit has because of where it sits in a number.'],
      ['What is the value of the 4 in 4,820?', '4,000'],
      ['What does > mean?', 'Greater than. 9 > 5 reads "nine is greater than five".'],
      ['What is skip counting?', 'Counting by the same step each time, like 5, 10, 15, 20.'],
    ],
  ),

  'addition-and-subtraction': T(
    `
Addition puts amounts together. Subtraction takes an amount away or finds the difference between two amounts. They are opposites, so each one can check the other.

## Key ideas

- The answer to an addition is the **sum**. The answer to a subtraction is the **difference**.
- Order does not matter in addition: 4 + 9 = 9 + 4. Order does matter in subtraction: 9 - 4 is not 4 - 9.
- When you add by column, line up the places and start at the ones. If a column adds to ten or more, **carry** the extra to the next place.
- When you subtract by column and the top digit is too small, **borrow** ten from the next place to the left.
- Use addition to check subtraction. If 83 - 27 = 56, then 56 + 27 should be 83.

## Example

Add 468 + 275. Ones: 8 + 5 = 13, write 3 and carry 1. Tens: 6 + 7 + 1 = 14, write 4 and carry 1. Hundreds: 4 + 2 + 1 = 7. The sum is 743.

Subtract 62 - 38. Ones: 2 is less than 8, so borrow a ten. Now it is 12 - 8 = 4. Tens: 5 - 3 = 2. The difference is 24.

## Watch out for

Forgetting that you borrowed. After you borrow, the digit you borrowed from is one smaller. Cross it out and write the new number so you do not lose track.

## Remember

Add to combine, subtract to take away or compare. Work from the ones place, carry and borrow carefully, and check your answer with the opposite operation.
`,
    [
      'The sum is the result of adding; the difference is the result of subtracting.',
      'Addition can be done in any order; subtraction cannot.',
      'Carry when a column makes ten or more; borrow when the top digit is too small.',
      'Check subtraction by adding the answer back.',
    ],
    [
      q('What is 468 + 275?', ['633', '733', '743', '753'], 2, 'Ones 13 (carry 1), tens 14 (carry 1), hundreds 7. The sum is 743.'),
      q('What is 62 - 38?', ['24', '26', '34', '36'], 0, 'Borrow a ten to get 12 - 8 = 4, then 5 - 3 = 2. The answer is 24.'),
      q('Which is true?', ['9 - 4 = 4 - 9', '9 + 4 = 4 + 9', '9 - 4 = 4 + 9', '4 - 9 = 9 - 4'], 1, 'Addition is the same in either order. Subtraction is not.'),
      q('You get 83 - 27 = 56. Which check proves it?', ['56 - 27 = 83', '56 + 27 = 83', '83 + 27 = 56', '27 - 56 = 83'], 1, 'Adding the answer to the number you took away should give the starting number: 56 + 27 = 83.'),
      q('A shop has 150 pens and sells 68. How many are left?', ['72', '82', '92', '218'], 1, '150 - 68 = 82.'),
    ],
    [
      ['What is a sum?', 'The answer to an addition.'],
      ['What is a difference?', 'The answer to a subtraction.'],
      ['What does carrying mean?', 'Moving the extra ten (or hundred) from a column to the next place on the left when adding.'],
      ['How can you check 83 - 27 = 56?', 'Add: 56 + 27 should equal 83.'],
    ],
  ),

  'multiplication-and-division': T(
    `
Multiplication is repeated addition. Division is sharing or grouping equally. Like addition and subtraction, they are opposites.

## Key ideas

- 4 x 3 means four groups of three: 3 + 3 + 3 + 3 = 12. The answer is the **product**.
- Order does not matter when you multiply: 4 x 3 = 3 x 4. Any number times 0 is 0, and any number times 1 is itself.
- Division splits a total into equal groups. In 12 / 4 = 3, 12 is the **dividend**, 4 is the **divisor**, and 3 is the **quotient**.
- Sometimes a number does not divide evenly. What is left over is the **remainder**. 13 / 4 = 3 remainder 1.
- Multiplication and division undo each other. Because 4 x 3 = 12, we know 12 / 4 = 3 and 12 / 3 = 4.

## Example

A box holds 6 eggs. How many eggs are in 7 boxes? 7 x 6 = 42.

Now share 25 candies among 4 friends. 4 x 6 = 24, so each friend gets 6 and there is 1 candy left over. So 25 / 4 = 6 remainder 1.

## Watch out for

Dividing by zero is not possible. You cannot share things among zero groups, so we say it is undefined.

## Remember

Multiply to find the total of equal groups, divide to share or group equally, and use one to check the other. Knowing your times tables makes everything faster.
`,
    [
      'Multiplication is repeated addition of equal groups.',
      'Any number times 0 is 0; any number times 1 is itself.',
      'Division splits a total into equal groups and may leave a remainder.',
      'You cannot divide by zero.',
    ],
    [
      q('What is 7 x 6?', ['36', '42', '48', '49'], 1, 'Seven groups of six is 42.'),
      q('What is 13 / 4?', ['3 remainder 1', '3 remainder 2', '4 remainder 1', '2 remainder 5'], 0, '4 x 3 = 12 and 13 - 12 = 1, so the answer is 3 remainder 1.'),
      q('Which fact comes from 5 x 8 = 40?', ['40 / 8 = 5', '40 / 5 = 35', '8 / 40 = 5', '40 / 40 = 8'], 0, 'Division undoes multiplication, so 40 / 8 = 5 and 40 / 5 = 8.'),
      q('What is 9 x 0?', ['9', '1', '0', '90'], 2, 'Any number times zero is zero.'),
      q('24 pencils are shared equally among 6 children. How many does each get?', ['3', '4', '5', '18'], 1, '24 / 6 = 4.'),
    ],
    [
      ['What is a product?', 'The answer to a multiplication.'],
      ['What is a remainder?', 'What is left over when a number does not divide evenly.'],
      ['What is 8 x 1?', '8. Any number times 1 is itself.'],
      ['Why can you not divide by zero?', 'You cannot share something among zero groups, so it has no answer.'],
    ],
  ),

  'fractions-basics': T(
    `
A fraction names a part of a whole. If a pizza is cut into 8 equal slices and you eat 3, you ate three eighths of it, written 3/8.

## Key ideas

- The bottom number is the **denominator**. It tells how many equal parts the whole is cut into.
- The top number is the **numerator**. It tells how many of those parts you have.
- The parts must be equal. A pizza cut into one big piece and one tiny piece is not cut into halves.
- **Equivalent fractions** name the same amount: 1/2 = 2/4 = 4/8. Multiply or divide the top and bottom by the same number to find them.
- To compare fractions with the same denominator, the bigger numerator is bigger: 5/8 > 3/8. With the same numerator, the smaller denominator is bigger: 1/2 > 1/4, because halves are larger pieces than quarters.

## Example

Add 2/5 + 1/5. The denominators match, so keep the denominator and add the numerators: 3/5. You are adding fifths, just like adding apples.

Simplify 6/8. Both numbers divide by 2, so 6/8 = 3/4.

## Watch out for

When you add fractions with the same denominator, do not add the denominators. 1/5 + 1/5 is 2/5, not 2/10.

## Remember

The denominator says how many equal parts make a whole, the numerator says how many you have, and equivalent fractions are the same amount written differently.
`,
    [
      'Denominator = equal parts in the whole; numerator = parts you have.',
      'Equivalent fractions, like 1/2 and 2/4, are the same amount.',
      'With the same denominator, add only the numerators.',
      'Halves are bigger pieces than quarters.',
    ],
    [
      q('A pizza has 8 equal slices and you eat 3. What fraction did you eat?', ['8/3', '3/8', '3/5', '5/8'], 1, 'You ate 3 of the 8 parts, so 3/8.'),
      q('Which fraction equals 1/2?', ['2/3', '3/5', '4/8', '1/4'], 2, '4/8 simplifies to 1/2 because both numbers divide by 4.'),
      q('What is 2/5 + 1/5?', ['3/10', '3/5', '2/5', '3/25'], 1, 'Same denominator, so add the numerators: 2 + 1 = 3 fifths.'),
      q('Which is larger?', ['1/4', '1/2', 'They are equal', 'You cannot tell'], 1, 'With the same numerator, fewer parts means bigger parts. A half is bigger than a quarter.'),
      q('What is 6/8 in simplest form?', ['2/3', '3/4', '1/2', '6/4'], 1, 'Divide top and bottom by 2 to get 3/4.'),
    ],
    [
      ['What is a denominator?', 'The bottom number: how many equal parts the whole is cut into.'],
      ['What is a numerator?', 'The top number: how many parts you have.'],
      ['Name a fraction equal to 1/2.', '2/4 (also 3/6, 4/8 and so on).'],
      ['What is 1/5 + 1/5?', '2/5. Add the numerators and keep the denominator.'],
    ],
  ),

  'measuring-time-and-money': T(
    `
Telling time and counting money are two measuring skills you will use every day. Both are built on numbers you already know.

## Key ideas

- There are 60 seconds in a minute, 60 minutes in an hour, 24 hours in a day and 7 days in a week. A year has 12 months, or about 365 days.
- On a clock, the short hand shows the hour and the long hand shows the minutes. "Half past" means 30 minutes after, and "quarter to" means 15 minutes before the next hour.
- **Elapsed time** is how long something takes. From 2:15 to 3:00 is 45 minutes.
- Money is counted by value, not by size. Many countries use a main unit that splits into 100 smaller parts, like dollars and cents, or pesos and centavos.
- To find change, subtract what you spent from what you paid.

## Example

A class starts at 9:30 and ends at 11:10. From 9:30 to 10:30 is 1 hour. From 10:30 to 11:10 is 40 minutes. The class lasts 1 hour 40 minutes.

You buy a notebook for 35 and a pen for 12, so the total is 47. You pay with 100. Your change is 100 - 47 = 53.

## Watch out for

Time is not counted in tens. 1 hour 45 minutes plus 30 minutes is 2 hours 15 minutes, not 1 hour 75 minutes.

## Remember

Time uses 60s and 24s, money uses 100s, and both problems become easy when you break them into steps: add up the total first, then subtract to find change or elapsed time.
`,
    [
      '60 seconds make a minute; 60 minutes make an hour; 24 hours make a day.',
      'Elapsed time is how long something takes from start to finish.',
      'Change = amount paid minus total cost.',
      'Time is not counted in tens, so be careful when adding minutes.',
    ],
    [
      q('How many minutes are in 2 hours?', ['60', '100', '120', '200'], 2, '2 x 60 = 120 minutes.'),
      q('A film starts at 6:45 and ends at 8:15. How long is it?', ['1 hour', '1 hour 30 minutes', '2 hours', '2 hours 30 minutes'], 1, 'From 6:45 to 7:45 is 1 hour, then 30 more minutes to 8:15.'),
      q('You spend 47 and pay with 100. What is your change?', ['43', '53', '57', '147'], 1, '100 - 47 = 53.'),
      q('What time is "quarter to 5"?', ['4:15', '4:45', '5:15', '5:45'], 1, 'Quarter to 5 means 15 minutes before 5:00, which is 4:45.'),
      q('How many days are in 3 weeks?', ['14', '21', '24', '30'], 1, '3 x 7 = 21 days.'),
    ],
    [
      ['How many minutes in an hour?', '60.'],
      ['What is elapsed time?', 'How much time passes between a start time and an end time.'],
      ['How do you find change?', 'Subtract the total cost from the amount you paid.'],
      ['What time is half past 3?', '3:30.'],
    ],
  ),
}
